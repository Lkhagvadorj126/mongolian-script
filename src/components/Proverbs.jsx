"use client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Nav from "./Nav";
import { useData } from "../context/DataContext";

export default function Proverbs() {
  const { data } = useData();
  const router = useRouter();

  const proverbItems = useMemo(() => {
    const arr = data.filter((item) => item.type === "zuirUg");
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 5);
  }, [data]);

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [disabled, setDisabled] = useState(false);

  const s = proverbItems[current];

  if (!s) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700 text-xl">
        Датаг ачаалж байна...
      </div>
    );
  }

  const handleSelect = (idx) => {
    if (disabled) return;

    setSelected(idx);
    setDisabled(true);

    const isCorrect = s.answer[idx] === s.correctAnswer;
    const newAnswer = {
      type: "proverbs",
      question: s.question,
      selected: s.answer[idx],
      correct: s.correctAnswer,
      isCorrect,
      xp: isCorrect ? 60 : 0,
    };

    const updated = [...answers, newAnswer];
    setAnswers(updated);

    setTimeout(() => {
      if (current < proverbItems.length - 1) {
        setCurrent(current + 1);
        setSelected(null);
        setDisabled(false);
      } else {
        router.push(
          `/result?total=${proverbItems.length}&answers=${encodeURIComponent(
            JSON.stringify(updated)
          )}`
        );
      }
    }, 500);
  };

  const progress = ((current + 1) / proverbItems.length) * 100;

  return (
    <div>
      <div className="max-w-[1300px] m-auto">
        <Nav />
        <div className="min-h-screen p-6 flex flex-col items-center">
          <div className="w-full max-w-[1000px] mb-6">
            <div className="h-3 w-full bg-yellow-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D37709] transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-center text-sm text-gray-700 mt-1">
              {current + 1} / {proverbItems.length}
            </p>
          </div>
          <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-[1000px]">
            <h1 className="text-2xl font-bold text-gray-800 text-center mb-5">
              {s.question}
            </h1>

            <div className="w-full h-60 flex items-center justify-center bg-yellow-50 rounded-xl mb-5">
              <img
                src={s.pic}
                className="max-h-full p-3 object-contain w-full"
                alt=""
              />
            </div>

            <div className="flex flex-col gap-3">
              {s.answer.map((ans, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={disabled}
                  className={`w-full py-3 rounded-lg font-medium text-sm border transition
                    ${
                      selected === idx
                        ? "bg-amber-500 text-white border-amber-600 shadow"
                        : "bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200 hover:shadow"
                    }`}
                >
                  {ans}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
