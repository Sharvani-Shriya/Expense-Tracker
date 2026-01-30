# 💰 Expense Tracker

A modern, responsive, and secure personal finance management application built with **React**, **Firebase**, and **Tailwind CSS**.

![Dashboard Preview](https://via.placeholder.com/800x400?text=Expense+Tracker+Dashboard)

## ✨ Features

- **Authentication**: Secure Google-style login and signup using Firebase Auth.
- **Transaction Management**: Add, view, and delete income and expense records.
- **Categorization**: Group transactions by category (Food, Bills, Shopping, etc.) for better insights.
- **Visual Analytics**: Interactive Doughnut charts to visualize spending patterns.
- **Monthly Budgeting**: Set monthly limits and track your progress with dynamic progress bars.
- **Advanced Filtering**: Filter by type, category, and date range.
- **Sorting**: Organize transactions by date or amount.
- **Fully Responsive**: Sleek UI designed for mobile and desktop.

## 🚀 Tech Stack

- **Frontend**: React 19, Tailwind CSS 4
- **Backend/Database**: Firebase (Firestore, Auth)
- **State Management**: React Hooks (useReducer, useContext)
- **Charts**: Chart.js, React-Chartjs-2
- **Build Tool**: Vite

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Firebase project

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/expense-tracker.git
   cd expense-tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Firebase**:
   - Create a `.env` file in the root directory.
   - Copy the content from `.env.example` and fill in your Firebase credentials.

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 📄 Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file:

- `VITE_API_KEY`
- `VITE_AUTH_DOMAIN`
- `VITE_PROJECT_ID`
- `VITE_STORAGE_BUCKET`
- `VITE_MESSAGING_SENDER_ID`
- `VITE_APP_ID`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

