import React from "react";

export default function Login({ onLogin }) {
  const fakeLogin = () => {
    onLogin({ name: "Sije_sh S" });
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card p-5 app-card" style={{ width: 380 }}>
        <h3 className="text-center mb-3">Expense Tracker</h3>
        <div className="text-center mb-4">
          <i className="bi bi-wallet2" style={{ fontSize: "3rem" }}></i>
        </div>
        <button className="btn btn-danger w-100 mb-2" onClick={fakeLogin}>
          <i className="bi bi-google"></i> Login with Google
        </button>
        <button className="btn btn-outline-secondary w-100" onClick={() => onLogin({ name: "Guest" })}>
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
