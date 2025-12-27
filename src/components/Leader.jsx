"use client";
import { useEffect, useState } from "react";
import Nav from "./Nav";

export default function Leader() {
  const [users, setUsers] = useState([]);
  const [topUsers, setTopUsers] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [levelCounts, setLevelCounts] = useState({});

  const levelOrder = ["uy", "ug", "holbooUg", "oguulber", "proverbs"];
  const levelNames = {
    uy: "Үе",
    ug: "Үг",
    holbooUg: "Холбоо үг",
    oguulber: "Өгүүлбэр",
    proverbs: "Зүйр цэцэн үгс",
  };

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const uniqueUsers = storedUsers.filter(
      (user, index, self) =>
        index === self.findIndex((u) => u.email === user.email)
    );

    setUsers(uniqueUsers);
    const sorted = [...uniqueUsers].sort((a, b) => (b.xp || 0) - (a.xp || 0));
    setTopUsers(sorted.slice(0, 10));
    const counts = { uy: 0, ug: 0, holbooUg: 0, oguulber: 0, proverbs: 0 };
    uniqueUsers.forEach((u) => {
      const lastCompleted =
        levelOrder
          .filter((lvl) => (u.levelProgress?.[lvl] ?? 0) >= 100)
          .pop() || "uy";
      counts[lastCompleted] += 1;
    });
    setLevelCounts(counts);
  }, []);

  const displayedUsers = showAll ? users : topUsers;

  return (
    <div>
      <div className="max-w-[1300px] m-auto px-4 py-4">
        <Nav />

        <div className="p-6 m-6 border border-[#FCEDAD] rounded-2xl shadow-[0_10px_30px_rgba(252,237,173,0.45)] bg-white">
          <div className="flex flex-col gap-2 mb-3">
            <h1 className="text-2xl font-bold text-[#733D1E]">
              Тэргүүлэгчдийн самбар
            </h1>
            <p className="text-gray-500">Хамгийн өндөр оноотой тоглогчид</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {Object.keys(levelCounts).map((lvl) => (
              <div
                key={lvl}
                className="bg-yellow-50 border border-yellow-300 rounded-2xl p-4 text-center"
              >
                <p className="font-semibold text-[#DC7107] text-lg">
                  {levelCounts[lvl]}
                </p>
                <p className="text-gray-500 text-sm">{levelNames[lvl]}</p>
              </div>
            ))}
          </div>
          <div className="bg-yellow-100 border border-yellow-300 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <p className="text-[#6D370D] font-semibold">
              Нийт сурагчид: {users.length}
            </p>
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-white border border-yellow-400 text-[#72381A] px-4 py-2 rounded-lg hover:bg-yellow-50"
            >
              {showAll ? "Дахин багасгах" : "Бүгдийг харах"}
            </button>
          </div>
          <div className="space-y-4">
            {displayedUsers.map((player, idx) => {
              const lastCompletedLevel =
                levelOrder
                  .filter((lvl) => (player.levelProgress?.[lvl] ?? 0) >= 100)
                  .pop() || "uy";

              return (
                <div
                  key={idx}
                  className={`flex flex-col sm:flex-row justify-between items-center p-5 rounded-2xl border-2 ${
                    idx === 0
                      ? "bg-yellow-200 border-yellow-400"
                      : idx === 1
                      ? "bg-yellow-100 border-yellow-300"
                      : idx === 2
                      ? "bg-yellow-50 border-yellow-200"
                      : "bg-gray-50 border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3 sm:mb-0">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="12"
                        cy="14"
                        r="5"
                        stroke={idx === 0 ? "#DC7107" : "#9CA3AF"}
                        strokeWidth="2"
                      />
                      <path
                        d="M9 3H15L13 9H11L9 3Z"
                        stroke={idx === 0 ? "#DC7107" : "#9CA3AF"}
                        strokeWidth="2"
                      />
                    </svg>
                    <div>
                      <h3 className="font-semibold text-[#72381A]">
                        {player.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Түвшин {levelNames[lastCompletedLevel]} • XP:{" "}
                        {player.xp || 0}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <h2 className="text-3xl font-bold text-[#72381A]">
                      {player.xp || 0}
                    </h2>
                    <p className="text-sm text-gray-500">оноо</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
