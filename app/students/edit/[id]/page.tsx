import Link from "next/link";
import { notFound } from "next/navigation";
import StudentForm from "../../../components/StudentForm";
import { supabase } from "@/lib/supabase";

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data: student } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!student) notFound();

  return (
    <main>
      <Link href="/students" className="link">
        ← Orqaga
      </Link>
      <h1>Tahrirlash</h1>
      <StudentForm student={student} />
    </main>
  );
}
