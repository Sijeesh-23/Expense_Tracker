import React from "react";

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover table-striped table-fixed mb-0">
        <thead className="table-dark">
          <tr>
            <th style={{width: '25%'}}>Title</th>
            <th style={{width: '12%'}}>Amount</th>
            <th style={{width: '15%'}}>Category</th>
            <th style={{width: '18%'}}>Date</th>
            <th style={{width: '20%'}}>Note</th>
            <th style={{width: '10%'}}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.length === 0 && (
            <tr><td colSpan="6" className="text-center">No expenses yet</td></tr>
          )}
          {expenses.map(e => (
            <tr key={e.id}>
              <td>{e.title}</td>
              <td>₹{e.amount}</td>
              <td>{e.category}</td>
              <td>{e.date}</td>
              <td style={{whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{e.note || "-"}</td>
              <td>
                <button className="btn btn-sm btn-warning me-1" onClick={() => onEdit(e)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
