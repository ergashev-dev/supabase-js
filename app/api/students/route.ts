import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase.from("students").select("*").order("id");

  if (error) {
    return Response.json({ message: error.message }, { status: 500 });
  }

  return Response.json(data);
}

export async function POST(request: Request) {
  const { name, age, score } = await request.json();

  if (!name) {
    return Response.json({ message: "Ism kiritilmagan" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("students")
    .insert({ name, age, score })
    .select()
    .single();

  if (error) {
    return Response.json({ message: error.message }, { status: 500 });
  }

  return Response.json(data, { status: 201 });
}
