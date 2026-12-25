import { supabase } from "@/lib/supabase";

type Props = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Props) {
  const { id } = await params;
  const { name, age, score } = await request.json();

  if (!name) {
    return Response.json({ message: "Ism kiritilmagan" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("students")
    .update({ name, age, score })
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) {
    return Response.json({ message: error.message }, { status: 500 });
  }

  if (!data) {
    return Response.json({ message: "Talaba topilmadi" }, { status: 404 });
  }

  return Response.json(data);
}

export async function DELETE(request: Request, { params }: Props) {
  const { id } = await params;
  const { error } = await supabase.from("students").delete().eq("id", id);

  if (error) {
    return Response.json({ message: error.message }, { status: 500 });
  }

  return Response.json({ message: "Talaba o'chirildi" });
}
