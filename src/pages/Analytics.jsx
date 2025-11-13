import React from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

export default function Analytics({ expenses, onBack }) {
  // =======================
  // CATEGORY TOTALS - PIE
  // =======================
  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount || 0);
    return acc;
  }, {});

  const pieData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: "Amount",
        data: Object.values(categoryTotals),
        backgroundColor: [
          "#0d6efd90",
          "#dc354590",
          "#19875490",
          "#ffc10790",
          "#6610f290",
          "#20c99790",
        ],
        borderColor: [
          "#0d6efd",
          "#dc3545",
          "#198754",
          "#ffc107",
          "#6610f2",
          "#20c997",
        ],
        borderWidth: 2,
      },
    ],
  };

  // =======================
  // MONTHLY TOTALS - BAR
  // =======================
  const monthlyTotals = Array(12).fill(0);

  expenses.forEach((e) => {
    if (!e.date) return;
    const d = new Date(e.date);
    const month = d.getMonth();
    monthlyTotals[month] += Number(e.amount || 0);
  });

  const barData = {
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ],
    datasets: [
      {
        label: "Monthly Spending (₹)",
        data: monthlyTotals,
        backgroundColor: "#0d6efd90",
        borderColor: "#0d6efd",
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="container my-4">
      <button className="btn btn-outline-secondary mb-3" onClick={onBack}>
        ← Back
      </button>

      <h3 className="mb-4">Analytics</h3>

      <div className="row">
        {/* Pie Chart */}
        <div className="col-md-6 mb-4">
          <div className="card p-4 app-card shadow-sm">
            <h5 className="text-center mb-3">Category Breakdown</h5>
            {Object.keys(categoryTotals).length === 0 ? (
              <p className="text-center text-muted">No data</p>
            ) : (
              <Pie data={pieData} />
            )}
          </div>
        </div>

        {/* Bar Chart */}
        <div className="col-md-6 mb-4">
          <div className="card p-4 app-card shadow-sm">
            <h5 className="text-center mb-3">Monthly Spending</h5>
            <Bar data={barData} />
          </div>
        </div>
      </div>
    </div>
  );
}
