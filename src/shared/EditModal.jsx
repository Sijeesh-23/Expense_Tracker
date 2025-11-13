import React, { useState } from "react";

export default function EditModal({ expense, onClose, onSave }) {
  const [form, setForm] = useState({ ...expense });

  const save = () => {
    if (!form.title || !form.amount || !form.date) return alert("Complete required fields");
    onSave(form);
  };

  return (
    <div className="modal d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.4)" }}>
      <div className="modal-dialog">
        <div className="modal-content app-card">
          <div className="modal-header">
            <h5 className="modal-title">Edit Expense</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <div className="mb-2">
              <label className="form-label">Title</label>
              <input className="form-control" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
            </div>

            <div className="mb-2">
              <label className="form-label">Amount</label>
              <input type="number" className="form-control" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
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
              <textarea className="form-control" value={form.note} onChange={e => setForm({...form, note: e.target.value})}></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-warning" onClick={() => save()}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
