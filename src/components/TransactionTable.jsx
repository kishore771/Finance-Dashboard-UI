import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const TransactionTable = () => {
  const { transactions, role, deleteTransaction, filter, setFilter } = useContext(AppContext);

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="card mt-6">
      <h3 className="font-semibold mb-4">Transactions</h3>

      <input
        placeholder="Search category..."
        className="input mb-4 w-full"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {filtered.length === 0 && (
        <p className="text-center text-gray-500">No transactions found 🚫</p>
      )}

      <table className="w-full text-left">
        <thead className="bg-gray-100 dark:bg-gray-700">
          <tr className="border-b text-gray-500">
            <th className="py-3 px-4">Date</th>
            <th className="py-3 px-4">Amount</th>
            <th className="py-3 px-4">Category</th>
            <th className="py-3 px-4">Type</th>
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody >
          {filtered.map(t => (
            <tr key={t.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              <td className="py-3 px-4">{t.date}</td>
              <td className="py-3 px-4">₹{t.amount.toLocaleString()}</td>
              <td className="py-3 px-4">{t.category}</td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded text-sm ${
                  t.type === "income"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}>
                  {t.type}
                </span>
              </td>

              {role === "admin" && (
                <td className="py-3 px-4">
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;