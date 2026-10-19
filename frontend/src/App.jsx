import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import { NoteIcon } from "./components/Icons";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Register from "./components/Register";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const { data } = await axios.get("/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(data);
      } catch {
        localStorage.removeItem("token");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-paper">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sidebar text-paper shadow-float">
          <NoteIcon className="h-6 w-6" />
        </span>
        <span className="mt-6 h-7 w-7 animate-spin rounded-full border-2 border-line border-t-accent" />
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
          Opening your notes
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      {user && <Navbar user={user} setUser={setUser} />}

      <div className={user ? "pt-16 lg:pl-[272px] lg:pt-0" : ""}>
        <Routes>
          <Route
            path="/login"
            element={user ? <Navigate to="/" replace /> : <Login setUser={setUser} />}
          />
          <Route
            path="/register"
            element={
              user ? <Navigate to="/" replace /> : <Register setUser={setUser} />
            }
          />
          <Route
            path="/"
            element={user ? <Home user={user} /> : <Navigate to="/login" replace />}
          />
          <Route
            path="*"
            element={<Navigate to={user ? "/" : "/login"} replace />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
