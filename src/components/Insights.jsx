const Insights = ({ transactions }) => {
  const expenses = transactions.filter(t => t.type === "expense");

  const highest = expenses.reduce((max, t) =>
    t.amount > (max?.amount || 0) ? t : max, null
  );

  return (
    <div className="card mt-6 ">
      <h3 className="font-semibold mb-2">Insights</h3>

      {highest && (
        <p>
          🥇 Highest spending:
          <span className="text-red-500 font-bold ml-1">
            {highest.category}
          </span>
          (₹{highest.amount})
        </p>
      )}
    </div>
  );
};

export default Insights;