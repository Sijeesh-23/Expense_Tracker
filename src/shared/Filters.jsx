import React from "react";

export default function Filters({ filter, onChange }) {
  return (
    <div className="d-flex flex-wrap gap-2 align-items-center">
      <input className="form-control" placeholder="Search..." style={{ maxWidth: 220 }} value={filter.q} onChange={e => onChange({...filter, q: e.target.value})} />
      <select className="form-select" style={{ maxWidth: 160 }} value={filter.category} onChange={e => onChange({...filter, category: e.target.value})}>
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Others</option>
      </select>

      <input type="date" className="form-control" style={{ maxWidth: 160 }} value={filter.start} onChange={e => onChange({...filter, start: e.target.value})} />
      <input type="date" className="form-control" style={{ maxWidth: 160 }} value={filter.end} onChange={e => onChange({...filter, end: e.target.value})} />

      <button className="btn btn-outline-secondary" onClick={() => onChange({ q: "", category: "All", start: "", end: "" })}>Reset</button>
    </div>
  );
}
