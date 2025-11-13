import React from "react";

export default function ExpenseCard({ expense, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm mb-3 p-3">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <h6 className="mb-1">{expense.title}</h6>
          <small className="text-muted">Category: {expense.category}</small>
        </div>
        <div className="text-end">
          <div className="fw-bold">₹{expense.amount}</div>
          <small className="text-muted">{expense.date}</small>
        </div>
      </div>

      <p className="mt-2 mb-2">{expense.note || "-"}</p>

      <div className="d-flex justify-content-end gap-2">
        <button className="btn btn-sm btn-warning" onClick={onEdit}>Edit</button>
        <button className="btn btn-sm btn-danger" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}
