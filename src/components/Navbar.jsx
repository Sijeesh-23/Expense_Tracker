import React from "react";

export default function Navbar({ onNavigate, pages, current, onLogout, user }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <a className="navbar-brand" href="#" onClick={(e)=>{e.preventDefault(); onNavigate(pages.DASH);}}>Expense Tracker</a>

      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item">
            <button className={`nav-link btn btn-link ${current===pages.DASH ? "text-white fw-bold" : "text-light"}`} onClick={()=>onNavigate(pages.DASH)}>Dashboard</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link btn btn-link ${current===pages.ANALYTICS ? "text-white fw-bold" : "text-light"}`} onClick={()=>onNavigate(pages.ANALYTICS)}>Analytics</button>
          </li>
          <li className="nav-item ms-3">
            <span className="text-light me-2">{user ? user.name : "Guest"}</span>
            <button className="btn btn-outline-light btn-sm" onClick={onLogout}>Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
