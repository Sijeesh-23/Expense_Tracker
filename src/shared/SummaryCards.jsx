import React from "react";

export default function SummaryCards({ expenses }) {
  const total = (expenses || []).reduce((s, e) => s + Number(e.amount || 0), 0);
  const thisMonth = (() => {
    const now = new Date();
    const m = now.getMonth(), y = now.getFullYear();
    return (expenses || []).filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === m && d.getFullYear() === y;
    }).reduce((s, e) => s + Number(e.amount || 0), 0);
  })();

  // example budget (to replace later)
  const budget = 20000;
  const remaining = budget - thisMonth;

  return (
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card summary-card app-card p-3 card-border-left" style={{ borderLeftColor: "#dc3545" }}>
          <small>Total Spent</small>
          <h4 className="text-danger">₹{total}</h4>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card summary-card app-card p-3 card-border-left" style={{ borderLeftColor: "#0d6efd" }}>
          <small>Monthly (this month)</small>
          <h4 className="text-primary">₹{thisMonth}</h4>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card summary-card app-card p-3 card-border-left" style={{ borderLeftColor: "#198754" }}>
          <small>Remaining (est.)</small>
          <h4 className="text-success">₹{remaining}</h4>
        </div>
      </div>
    </div>
  );
}
