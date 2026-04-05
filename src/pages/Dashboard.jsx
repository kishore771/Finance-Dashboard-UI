import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCard from "../components/SummaryCard";
import ChartSection from "../components/ChartSection";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import AddTransaction from "../components/AddTransaction";
import Insights from "../components/Insights";
import ThemeToggle from "../components/ThemeToggle";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">Finance Dashboard</h1>

      <ThemeToggle />
      <RoleSwitcher />
      <AddTransaction />

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <SummaryCard title="Balance" amount={balance} />
        <SummaryCard title="Income" amount={income} />
        <SummaryCard title="Expenses" amount={expense} />
      </div>

      <ChartSection transactions={transactions} />
      <TransactionTable />
      <Insights transactions={transactions} />
    </div>
  );
};

export default Dashboard;