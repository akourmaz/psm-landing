"use client";

import { useState } from "react";

export default function CallbackForm({ variant = "hero" }: { variant?: "hero" | "footer" }) {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length >= 10) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className={`rounded p-6 text-center border ${variant === "hero" ? "bg-white/10 border-white/10" : "bg-primary/5 border-border-light"}`}>
        <p className="text-base font-bold">Спасибо! Перезвоним в рабочее время.</p>
        <p className="text-xs mt-1.5 opacity-60 uppercase tracking-wide">Пн–Пт: 9:00–17:00</p>
      </div>
    );
  }

  const isHero = variant === "hero";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+7 (___) ___-__-__"
        required
        className={`flex-1 px-4 py-3 rounded text-sm font-medium border-0 outline-none ${
          isHero
            ? "bg-white/90 text-gray-900 placeholder:text-gray-400"
            : "bg-white text-gray-900 placeholder:text-gray-400 ring-1 ring-border"
        }`}
      />
      <button
        type="submit"
        className="px-6 py-3 rounded font-bold text-sm uppercase tracking-wide transition-colors whitespace-nowrap cursor-pointer bg-accent hover:bg-accent-hover text-white"
      >
        Перезвоните мне
      </button>
    </form>
  );
}
