"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton({ id }: { id: number }) {
  const router = useRouter();

  async function handleDelete() {
    await fetch(`/api/students/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <button className="link danger" onClick={handleDelete}>
      O'chirish
    </button>
  );
}
