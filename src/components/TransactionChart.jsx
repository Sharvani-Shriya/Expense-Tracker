import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function TransactionChart({ transactions }) {

    const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other']
    const colors = [
        '#f87171', // Food - red-400
        '#60a5fa', // Transport - blue-400
        '#c084fc', // Shopping - purple-400
        '#facc15', // Bills - yellow-400
        '#e879f9', // Entertainment - pink-400
        '#9ca3af', // Other - gray-400
    ]

    const categorySums = categories.map(cat => {
        return transactions
            .filter(t => t.category === cat)
            .reduce((acc, curr) => acc + Number(curr.amount), 0)
    })

    // Only show categories > 0 to avoid clutter
    const data = {
        labels: categories,
        datasets: [
            {
                label: '# of Votes',
                data: categorySums,
                backgroundColor: colors,
                borderColor: colors.map(c => c), // same border
                borderWidth: 1,
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'circle'
                }
            }
        },
        maintainAspectRatio: false
    }

    // If no data, don't show chart
    const total = categorySums.reduce((a, b) => a + b, 0)
    if (total === 0) return null

    return (
        <div className="h-[250px] w-full flex justify-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
            <Doughnut data={data} options={options} />
        </div>
    )
}
