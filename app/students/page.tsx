import Link from "next/link";
import DeleteButton from "../components/DeleteButton";
import { supabase, type Student } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function StudentsPage() {
  const { data, error } = await supabase.from("students").select("*").order("id");

  const students: Student[] = data ?? [];

  return (
    <main>
      <div className="top">
        <h1>Talabalar</h1>
        <Link href="/students/add" className="button">
          Qo'shish
        </Link>
      </div>

      {error && <p className="error">{error.message}</p>}

      <table>
        <thead>
          <tr>
            <th>Ismi</th>
            <th>Yoshi</th>
            <th>Bali</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.score}</td>
              <td className="actions">
                <Link href={`/students/edit/${student.id}`} className="link">
                  Tahrirlash
                </Link>
                <DeleteButton id={student.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
