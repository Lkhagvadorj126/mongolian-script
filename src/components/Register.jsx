"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toLowerCase());

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Нэр оруулна уу");
    if (!validEmail(form.email)) return setError("Зөв и-мэйл оруулна уу");
    if (form.password.length < 6)
      return setError("Нууц үг дор хаяж 6 тэмдэгт байх ёстой");
    if (form.password !== form.confirm)
      return setError("Нууц үг таарахгүй байна");

    setLoading(true);

    try {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.some((u) => u.email === form.email.toLowerCase())) {
        setLoading(false);
        return setError("Энэ и-мэйл бүртгэлтэй байна");
      }

      const newUser = {
        id: Date.now(),
        name: form.name.trim(),
        email: form.email.toLowerCase(),
        password: form.password,
        xp: 0,
        levelProgress: { uy: 0, ug: 0, holbooUg: 0, oguulber: 0, proverbs: 0 },
        createdAt: new Date().toISOString(),
      };

      const updatedUsers = [...users, newUser];
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      localStorage.setItem("loggedUser", JSON.stringify(newUser));

      setTimeout(() => router.push("/dashboard"), 100);
    } catch (err) {
      setError("Алдаа гарлаа.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#FFF7ED]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-yellow-400 p-8">
        <h2 className="text-2xl font-bold text-[#733D1E] mb-2">Бүртгүүлэх</h2>
        {error && <div className="text-red-600 mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-yellow-400"
            placeholder="Таны нэр"
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-yellow-400"
            placeholder="name@example.com"
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-yellow-400"
            placeholder="••••••••"
          />
          <input
            name="confirm"
            type="password"
            value={form.confirm}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-yellow-400"
            placeholder="••••••••"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#E68500] text-white font-semibold rounded-lg"
          >
            {loading ? "Бүртгэж байна..." : "Бүртгүүлэх"}
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-600">
          Бүртгэлтэй юу?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-[#E68500] cursor-pointer font-semibold"
          >
            Нэвтрэх
          </span>
        </p>
      </div>
    </div>
  );
}
