import React, { useState } from "react";
import SummaryCards from "../shared/SummaryCards";
import AddExpense from "../shared/AddExpense";
import Filters from "../shared/Filters";
import ExpenseList from "../shared/ExpenseList";
import ExpenseCard from "../shared/ExpenseCard";
import EditModal from "../shared/EditModal";

export default function Dashboard({ expenses, addExpense, updateExpense, deleteExpense, onNavigate, user }) {
  const [filter, setFilter] = useState({ q: "", category: "All", start: "", end: "" });
  const [editing, setEditing] = useState(null);

  const openEdit = (expense) => setEditing(expense);
  const closeEdit = () => setEditing(null);

  // simple filter logic
  const filtered = expenses.filter(e => {
    const qMatch = filter.q ? (e.title || "").toLowerCase().includes(filter.q.toLowerCase()) : true;
    const catMatch = filter.category !== "All" ? e.category === filter.category : true;
    const startMatch = filter.start ? (e.date >= filter.start) : true;
    const endMatch = filter.end ? (e.date <= filter.end) : true;
    return qMatch && catMatch && startMatch && endMatch;
  });

  return (
    <div className="container my-4">
      <SummaryCards expenses={expenses} />
      <div className="row mt-4">
        <div className="col-md-4 mb-3">
          <div className="card p-3 app-card">
            <AddExpense onAdd={(data) => { addExpense(data); }} />
          </div>
        </div>

        <div className="col-md-8">
          <div className="card p-3 app-card">
            <Filters filter={filter} onChange={setFilter} />
            <div className="mt-3 d-none d-md-block">
              <ExpenseList expenses={filtered} onEdit={openEdit} onDelete={deleteExpense} />
            </div>

            <div className="d-md-none">
              {filtered.map(e => <ExpenseCard key={e.id} expense={e} onEdit={() => openEdit(e)} onDelete={() => deleteExpense(e.id)} />)}
            </div>
          </div>
        </div>
      </div>

      {editing && (
        <EditModal
          expense={editing}
          onClose={closeEdit}
          onSave={(updated) => { updateExpense(editing.id, updated); closeEdit(); }}
        />
      )}
    </div>
  );
}
