import { useEffect, useState, useRef } from "react"
import { db } from "../firebase/config"
import { collection, onSnapshot, query, where, orderBy } from "firebase/firestore"

export const useCollection = (collectionName, _query, _orderBy) => {
    const [documents, setDocuments] = useState(null)
    const [error, setError] = useState(null)

    // if we don't use a ref --> infinite loop in useEffect
    // _query is an array and is "different" on every function call
    const queryRef = useRef(_query)
    const orderByRef = useRef(_orderBy)

    useEffect(() => {
        let ref = collection(db, collectionName)

        if (queryRef.current) {
            ref = query(ref, where(...queryRef.current))
        }
        if (orderByRef.current) {
            // Order by requires index if mixed with where usually, but simple cases work
            // Caution: If filtering by uid and ordering by createdAt, an index is required
            ref = query(ref, orderBy(...orderByRef.current))
        }
        // Note: If using both, order depends on query construction. 
        // Here we need to be careful with Firebase indexing.
        // For this app, where('uid', '==', user.uid) and orderBy('createdAt', 'desc') needs index.

        const unsubscribe = onSnapshot(ref, (snapshot) => {
            let results = []
            snapshot.docs.forEach(doc => {
                results.push({ ...doc.data(), id: doc.id })
            })

            // update state
            setDocuments(results)
            setError(null)
        }, (error) => {
            console.log(error)
            setError('could not fetch the data')
        })

        // unsubscribe on unmount
        return () => unsubscribe()

    }, [collectionName, queryRef, orderByRef])

    return { documents, error }
}
