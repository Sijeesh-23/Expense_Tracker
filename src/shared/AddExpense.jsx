import React, { useState } from "react";

const defaultForm = { title: "", amount: "", category: "Food", date: "", note: "" };

export default function AddExpense({ onAdd }) {
  const [form, setForm] = useState(defaultForm);

  const submit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date) return alert("Please complete title, amount and date");
    onAdd(form);
    setForm(defaultForm);
  };

  return (
    <form onSubmit={submit}>
      <h5 className="mb-3">Add New Expense</h5>

      <div className="mb-2">
        <label className="form-label">Title</label>
        <input className="form-control" value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Enter title" />
      </div>

      <div className="mb-2">
        <label className="form-label">Amount (₹)</label>
        <input type="number" className="form-control" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} placeholder="Enter amount" />
      </div>

      <div className="mb-2">
        <label className="form-label">Category</label>
        <select className="form-select" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Others</option>
        </select>
      </div>

      <div className="mb-2">
        <label className="form-label">Date</label>
        <input type="date" className="form-control" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
      </div>

      <div className="mb-2">
        <label className="form-label">Note</label>
        <textarea className="form-control" value={form.note} onChange={e => setForm({...form, note: e.target.value})} />
      </div>

      <button type="submit" className="btn btn-primary w-100 mt-2">Add Expense</button>
    </form>
  );
}
