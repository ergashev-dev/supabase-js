import Link from "next/link";
import StudentForm from "../../components/StudentForm";

export default function AddStudentPage() {
  return (
    <main>
      <Link href="/students" className="link">
        ← Orqaga
      </Link>
      <h1>Yangi talaba</h1>
      <StudentForm />
    </main>
  );
}
