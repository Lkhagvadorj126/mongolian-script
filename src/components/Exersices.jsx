"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Exersices() {
  const router = useRouter();
  const [progress, setProgress] = useState({
    uy: 0,
    ug: 0,
    holbooUg: 0,
    oguulber: 0,
    proverbs: 0,
  });
  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedUser"));
    if (logged) {
      setProgress(
        logged.levelProgress || {
          uy: 0,
          ug: 0,
          holbooUg: 0,
          oguulber: 0,
          proverbs: 0,
        }
      );
    }
  }, []);

  const levels = [
    {
      title: "Үе",
      route: "/uy",
      key: "uy",
      desc: "Үетэй үгсийг уншиж сурах",
      level: "Эхлэл",
    },
    {
      title: "Үг",
      route: "/ug",
      key: "ug",
      desc: "Үгсийг унших",
      level: "Дунд",
    },
    {
      title: "Холбоо үг",
      route: "/holbooUg",
      key: "holbooUg",
      desc: "Холбоо үг унших",
      level: "Ахисан",
    },
    {
      title: "Өгүүлбэр",
      route: "/oguulber",
      key: "oguulber",
      desc: "Өгүүлбэр унших",
      level: "Мэргэжилтэн",
    },
    {
      title: "Зүйр цэцэн үгс",
      route: "/proverbs",
      key: "proverbs",
      desc: "Утгыг тайлбарлах",
      level: "Үгийн хаан",
    },
  ];
  const isLevelAccessible = (index) => {
    if (index === 0) return true;
    for (let i = 0; i < index; i++) {
      const key = levels[i].key;
      if ((progress[key] ?? 0) < 100) return false;
    }
    return true;
  };

  return (
    <div className="max-w-[1300px] m-auto p-3">
      <div className="text-center m-5">
        <p className="text-[#733D1E] font-bold mt-2 text-3xl">
          Монгол бичгийг 5 түвшингээр сурч, ахиц гаргая
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {levels.map((lvl, index) => {
          const value = progress[lvl.key] ?? 0;
          const isLocked = !isLevelAccessible(index);

          return (
            <div
              key={lvl.key}
              className={`border border-yellow-400 rounded-2xl p-5 bg-white shadow-sm ${
                isLocked ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              <h2 className="text-xl font-bold text-brown-700">{lvl.title}</h2>
              <p className="text-gray-600 mt-1">{lvl.desc}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-gray-600">Түвшин:</span>
                <span className="text-[#E68500] font-semibold">
                  {lvl.level}
                </span>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Ахиц</span>
                  <span>{value}%</span>
                </div>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E68500] transition-all duration-500"
                    style={{ width: `${value}%` }}
                  ></div>
                </div>
              </div>
              <button
                onClick={() => {
                  if (isLocked || value >= 100) return;
                  router.push(lvl.route);
                }}
                className={`w-full font-bold text-white py-2 rounded-lg mt-6 bg-[#E68500] ${
                  isLocked || value >= 100
                    ? "opacity-50 pointer-events-none"
                    : ""
                }`}
              >
                {value >= 100 ? "Дууссан" : "Эхлэх"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
