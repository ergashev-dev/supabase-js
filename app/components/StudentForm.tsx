"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Student } from "@/lib/supabase";

export default function StudentForm({ student }: { student?: Student }) {
  const router = useRouter();
  const [name, setName] = useState(student?.name ?? "");
  const [age, setAge] = useState(String(student?.age ?? ""));
  const [score, setScore] = useState(String(student?.score ?? ""));
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch(student ? `/api/students/${student.id}` : "/api/students", {
      method: student ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age: Number(age), score: Number(score) }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.message);
      return;
    }

    router.push("/students");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Ismi"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Yoshi"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        min="1"
        required
      />
      <input
        type="number"
        placeholder="Bali"
        value={score}
        onChange={(e) => setScore(e.target.value)}
        min="0"
        max="100"
        required
      />
      {error && <p className="error">{error}</p>}
      <button>{student ? "Saqlash" : "Qo'shish"}</button>
    </form>
  );
}
