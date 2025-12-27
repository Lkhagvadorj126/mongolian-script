"use client";
import { useEffect, useState } from "react";
import Nav from "./Nav";
import { ProfileAvatar } from "./Icons";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [completedLevels, setCompletedLevels] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);

  const levels = [
    { key: "uy", title: "Үе" },
    { key: "ug", title: "Үг" },
    { key: "holbooUg", title: "Холбоо үг" },
    { key: "oguulber", title: "Өгүүлбэр" },
    { key: "proverbs", title: "Зүйр цэцэн үгс" },
  ];

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedUser"));
    if (logged) {
      setUser(logged);

      const progress = logged.levelProgress || {};
      let completed = 0;
      levels.forEach((lvl) => {
        if ((progress[lvl.key] ?? 0) >= 100) completed++;
      });
      setCompletedLevels(completed);
      const nextLevelIndex = levels.findIndex(
        (lvl) => (progress[lvl.key] ?? 0) < 100
      );
      setCurrentLevel(
        nextLevelIndex === -1 ? levels.length : nextLevelIndex + 1
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F8FF]">
      <div className="max-w-[1300px] m-auto px-4 py-4">
        <Nav />

        <div className="bg-white border border-yellow-300 rounded-2xl p-6 mt-4">
          <h2 className="text-[#733D1E] text-xl font-semibold mb-6">
            Таны ахиц
          </h2>

          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
              <p className="text-[#DC7107] text-3xl font-bold">
                {user?.xp || 0}
              </p>
              <span className="text-gray-600">Нийт оноо</span>
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
              <p className="text-[#DC7107] text-3xl font-bold">
                {currentLevel}
              </p>
              <span className="text-gray-600">Одоогийн түвшин</span>
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
              <p className="text-[#DC7107] text-3xl font-bold">
                {completedLevels}/{levels.length}
              </p>
              <span className="text-gray-600">Дууссан түвшин</span>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 mt-4 border border-yellow-300 rounded-2xl p-6 flex items-center gap-4">
          <ProfileAvatar className="w-16 h-16" />
          <div>
            <p className="text-2xl font-bold text-[#72381A]">{user?.name}</p>
            <p className="text-gray-600">Түвшин {currentLevel} тоглогч</p>
          </div>
        </div>
      </div>
    </div>
  );
}
