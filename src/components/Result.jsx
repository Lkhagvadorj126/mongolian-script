"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "./Nav";

export default function Result() {
  const router = useRouter();
  const [answers, setAnswers] = useState([]);
  const [total, setTotal] = useState(0);
  const [type, setType] = useState("proverbs");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTotal(parseInt(params.get("total")) || 0);
    const ans = params.get("answers") ? JSON.parse(params.get("answers")) : [];
    setAnswers(ans);
    if (ans.length) setType(ans[0].type);
  }, []);

  const totalXp = answers.reduce((s, a) => s + a.xp, 0);
  const correctCount = answers.filter((a) => a.isCorrect).length;
  useEffect(() => {
    if (totalXp === 0) return;
    const logged = JSON.parse(localStorage.getItem("loggedUser"));
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (!logged) return;

    logged.xp = (logged.xp || 0) + totalXp;

    const updatedUsers = users.map((u) => (u.id === logged.id ? logged : u));
    localStorage.setItem("loggedUser", JSON.stringify(logged));
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  }, [totalXp]);
  useEffect(() => {
    if (!answers.length || !type) return;

    const percent = Math.round((correctCount / total) * 100);
    const logged = JSON.parse(localStorage.getItem("loggedUser"));
    const saved = logged.levelProgress || {
      uy: 0,
      ug: 0,
      holbooUg: 0,
      oguulber: 0,
      proverbs: 0,
    };

    if (percent > (saved[type] || 0)) {
      saved[type] = percent;
      logged.levelProgress = saved;
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = users.map((u) => (u.id === logged.id ? logged : u));
      localStorage.setItem("loggedUser", JSON.stringify(logged));
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    }
  }, [answers, total, type]);

  return (
    <div className="min-h-screen bg-[#F6F8FF]">
      <div className="max-w-[1300px] m-auto px-4 py-4">
        <Nav />

        <div className="bg-white border border-yellow-300 rounded-2xl p-8 mt-6 shadow-xl">
          <h1 className="text-3xl font-bold text-[#733D1E] mb-3">
            Таны үр дүн
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Нийт оноо: <b>{totalXp}</b> • Зөв хариулт:{" "}
            <b>
              {correctCount}/{total}
            </b>
          </p>
          <div className="mb-8 space-y-4">
            {answers.map((ans, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl border ${
                  ans.isCorrect
                    ? "border-green-400 bg-green-50"
                    : "border-red-400 bg-red-50"
                }`}
              >
                <p className="font-semibold mb-1">{ans.question}</p>
                <p className="text-sm">Таны хариулт: {ans.selected}</p>

                {!ans.isCorrect && (
                  <p className="text-sm text-red-600">
                    Зөв хариулт: {ans.correct}
                  </p>
                )}

                {ans.isCorrect && (
                  <p className="text-sm text-green-700">+{ans.xp} XP</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={() => router.push("/dashboard")}
              className="px-6 py-3 bg-white border border-yellow-400 text-[#733D1E] rounded-xl font-semibold hover:bg-yellow-50"
            >
              Сэдэв рүү буцах
            </button>
            <button
              onClick={() => router.push(`/${type}`)}
              className="px-6 py-3 bg-[#E7AE39] text-white rounded-xl font-semibold hover:bg-[#d59a26]"
            >
              Дахин шалгах
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
