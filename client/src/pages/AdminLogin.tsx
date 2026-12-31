import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FiEye, FiEyeOff, FiLock, FiMail, FiShield } from "react-icons/fi";
import api from "../api";

interface LoginResponse {
  success: boolean;
  token?: string;
  msg?: string;
}

const input = "w-full rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/60 py-3 pl-11 pr-12 text-sm outline-none transition focus:border-[var(--page-accent)] focus:ring-4 focus:ring-[var(--page-accent-soft)]";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post<LoginResponse>("/api/auth/login", form);
      if (res.data.success && res.data.token) {
        localStorage.setItem("token", res.data.token);
        navigate("/admin/dashboard");
      }
    } catch (failure: unknown) {
      const message = axios.isAxiosError<LoginResponse>(failure) ? failure.response?.data?.msg : undefined;
      setError(message || "Login failed");
    }
    setLoading(false);
  };

  if (localStorage.getItem("token")) return <Navigate to="/admin/dashboard" replace />;

  return (
    <main className="relative grid min-h-[75vh] place-items-center overflow-hidden px-4 py-16">
      <motion.div aria-hidden="true" className="absolute size-[34rem] rounded-full bg-[var(--page-accent-soft)] blur-3xl" animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} transition={{ duration: 14, repeat: Infinity }} />
      <motion.div initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-md rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-8 shadow-2xl backdrop-blur-xl">
        <motion.span initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ delay: 0.2, type: "spring" }}
          className="mx-auto grid size-16 place-items-center rounded-2xl bg-[var(--page-accent)] text-[var(--page-bg)] shadow-lg"><FiShield size={28} /></motion.span>
        <h1 className="mt-5 text-center text-2xl font-semibold">Admin sign in</h1>
        <p className="mb-6 mt-1 text-center text-xs text-[var(--page-muted)]">Manage your portfolio content.</p>
        {error && <motion.p role="alert" key={error} initial={{ x: -12 }} animate={{ x: [-12, 10, -6, 3, 0] }} className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2 text-center text-sm text-red-500">{error}</motion.p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="relative block">
            <span className="sr-only">Email</span>
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--page-muted)]" />
            <input type="email" required autoComplete="email" placeholder="Admin email" className={input} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          </label>
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--page-muted)]" />
            <input type={showPassword ? "text" : "password"} required autoComplete="current-password" placeholder="Password" aria-label="Password" className={input} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--page-accent)]">{showPassword ? <FiEyeOff /> : <FiEye />}</button>
          </div>
          <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full rounded-xl bg-[var(--page-accent)] py-3 font-semibold text-[var(--page-bg)] shadow-lg disabled:opacity-50">
            {loading ? "Signing in…" : "Sign in"}
          </motion.button>
        </form>
      </motion.div>
    </main>
  );
}
