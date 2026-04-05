import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

const AddTransaction = () => {
  const { addTransaction, role } = useContext(AppContext);

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
  });

  if (role !== "admin") return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    addTransaction({
      ...form,
      date: new Date().toISOString().split("T")[0],
      amount: Number(form.amount),
    });

    setForm({ amount: "", category: "", type: "expense" });
  };

  return (
    <form onSubmit={handleSubmit} className="card mt-4 flex gap-3 flex-wrap">
      <input type="number" placeholder="Amount" className="input"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <input placeholder="Category" className="input"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <select className="input"
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button className="btn">Add</button>
    </form>
  );
};

export default AddTransaction;