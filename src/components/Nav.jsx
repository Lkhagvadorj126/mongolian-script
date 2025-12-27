"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "../context/UserContext";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, setUser } = useUser();
  const [localUser, setLocalUser] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored =
        JSON.parse(localStorage.getItem("loggedUser") || "null") ||
        JSON.parse(localStorage.getItem("currentUser") || "null");
      if (stored && stored.name) {
        setLocalUser(stored);
      }
    } catch (err) {
      console.error("Failed to read user from localStorage", err);
    }
  }, []);

  const exercisePaths = [
    "/",
    "/uy",
    "/ug",
    "/holbooUg",
    "/oguulber",
    "/proverbs",
  ];
  const isExercise = exercisePaths.includes(pathname);
  const isLeader = pathname === "/leader";
  const isProfile = pathname === "/profile";

  const active = "bg-[#D37709] text-white";
  const normal = "text-gray-700 hover:bg-[#E18E30] hover:text-white";

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentUser");
      localStorage.removeItem("loggedUser");
    }
    if (setUser) setUser(null);
    router.push("/login");
  };
  const displayName = user?.name || localUser?.name || "Зочин";

  return (
    <div className="w-full bg-white shadow-sm">
      <div className="flex items-center justify-between p-3 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <img
            className="w-[45px]"
            src="https://img.pikbest.com/png-images/20240914/luxury-gold-royal-king-crown-icon-silhouette-crown-logo-design-template-_10834458.png!bw700"
            alt="Logo"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-bold">Үгийн Хаан</h1>
            <h1 className="text-sm md:text-base font-bold">{displayName}</h1>
          </div>
        </div>
        <div className="hidden md:flex gap-4">
          <Link
            href="/dashboard"
            className={`flex items-center gap-2 px-4 py-1 rounded-lg font-semibold transition-all ${
              isExercise ? active : normal
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
            </svg>
            Дасгал
          </Link>
          <Link
            href="/leader"
            className={`flex items-center gap-2 px-4 py-1 rounded-lg font-semibold transition-all ${
              isLeader ? active : normal
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 2L15 8l6 .9-4 4 1 6-6-3-6 3 1-6-4-4 6-.9 3-6z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Тэргүүлэгч
          </Link>
          <Link
            href="/profile"
            className={`flex items-center gap-2 px-4 py-1 rounded-lg font-semibold transition-all ${
              isProfile ? active : normal
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 12a5 5 0 100-10 5 5 0 000 10zM4 20a8 8 0 0116 0"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Профайл
          </Link>
          <button
            onClick={handleLogout}
            className="text-black hover:text-red-600 flex items-center gap-2 font-bold"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 3h4v18h-4" />
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
            </svg>
            Гарах
          </button>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden flex flex-col gap-3 px-5 pb-4">
          <Link
            href="/dashboard"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold ${
              isExercise ? active : "text-gray-700"
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
            </svg>
            Дасгал
          </Link>

          <Link
            href="/leader"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
              isLeader ? active : "text-gray-700"
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M12 2L15 8l6 .9-4 4 1 6-6-3-6 3 1-6-4-4 6-.9 3-6z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Тэргүүлэгч
          </Link>

          <Link
            href="/profile"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
              isProfile ? active : "text-gray-700"
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M12 12a5 5 0 100-10 5 5 0 000 10zM4 20a8 8 0 0116 0"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Профайл
          </Link>

          <button
            onClick={handleLogout}
            className="text-black hover:text-red-600 flex items-center gap-2 font-bold"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 3h4v18h-4" />
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
            </svg>
            Гарах
          </button>
        </div>
      )}
    </div>
  );
}
