import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, Legend
} from "recharts";

const ChartSection = ({ transactions }) => {
  const income = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const pieData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  const COLORS = ["#60A5FA", "#F87171"];

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-6">

      <div className="card">
        <h3 className="font-semibold mb-3">Balance Trend</h3>
        <LineChart width={300} height={200} data={transactions}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" />
        </LineChart>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-3">Income vs Expense</h3>
        
        <PieChart width={400} height={300} background="#423cc7">
            <div>
          <Pie
  data={pieData}
  dataKey="value"
  outerRadius={80}
  label
>
            {pieData.map((entry, index) => (
    <Cell key={index} fill={COLORS[index]} />
  ))}
          </Pie>
          </div>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
};

export default ChartSection;