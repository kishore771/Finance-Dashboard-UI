const SummaryCard = ({ title, amount }) => {
  return (
    <div className="card">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-3xl font-bold mt-2 text-blue-600">
        ₹{amount.toLocaleString()}
      </p>
    </div>
  );
};

export default SummaryCard;