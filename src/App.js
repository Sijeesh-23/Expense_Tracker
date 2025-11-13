import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";

// simple route state (no react-router to keep it minimal)
const PAGES = { LOGIN: "login", DASH: "dashboard", ANALYTICS: "analytics" };

function App() {
  const [page, setPage] = useState(PAGES.DASH); // default to dashboard
  const [user, setUser] = useState({ name: "You" });

  // expenses state persisted to localStorage
  const [expenses, setExpenses] = useState(() => {
    try {
      const raw = localStorage.getItem("expenses_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("expenses_v1", JSON.stringify(expenses));
  }, [expenses]);

  // CRUD functions
  const addExpense = (expense) => {
    setExpenses(prev => [{ ...expense, id: Date.now().toString() }, ...prev]);
  };

  const updateExpense = (id, updated) => {
    setExpenses(prev => prev.map(e => e.id === id ? { ...e, ...updated } : e));
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const logout = () => {
    setUser(null);
    setPage(PAGES.LOGIN);
  };

  return (
    <>
      <Navbar
        onNavigate={(p) => setPage(p)}
        pages={PAGES}
        current={page}
        onLogout={logout}
        user={user}
      />

      {page === PAGES.LOGIN && <Login onLogin={(u) => { setUser(u); setPage(PAGES.DASH); }} />}

      {page === PAGES.DASH && (
        <Dashboard
          expenses={expenses}
          addExpense={addExpense}
          updateExpense={updateExpense}
          deleteExpense={deleteExpense}
          onNavigate={(p) => setPage(p)}
          user={user}
        />
      )}

      {page === PAGES.ANALYTICS && (
        <Analytics expenses={expenses} onBack={() => setPage(PAGES.DASH)} />
      )}
    </>
  );
}

export default App;
