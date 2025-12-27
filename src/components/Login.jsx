"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(
      (u) =>
        u.email === form.email.toLowerCase() && u.password === form.password
    );

    if (!found) return setError("Имэйл эсвэл нууц үг буруу байна");

    localStorage.setItem("loggedUser", JSON.stringify(found));
    router.push("/dashboard");
  };

  return (
    <div className="max-w-[500px] m-auto p-6 mt-20 bg-white border border-yellow-400 rounded-2xl">
      <h1 className="text-3xl font-bold text-[#733D1E] text-center">Нэвтрэх</h1>
      {error && <p className="text-red-600 mt-3">{error}</p>}
      <form onSubmit={handleLogin} className="mt-6 space-y-5">
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Имэйл"
          className="w-full border border-yellow-400 p-3 rounded-lg"
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Нууц үг"
          className="w-full border border-yellow-400 p-3 rounded-lg"
        />
        <button
          type="submit"
          className="w-full bg-[#E68500] text-white py-3 rounded-lg font-bold"
        >
          Нэвтрэх
        </button>
      </form>
      <p className="mt-6 text-sm text-center text-gray-500">
        Бүртгэлгүй юу?{" "}
        <span
          onClick={() => router.push("/register")}
          className="text-[#E68500] cursor-pointer font-semibold"
        >
          Бүртгүүлэх
        </span>
      </p>
    </div>
  );
}
