import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("workout_completions")
      .select("*")
      .order("completed_date", { ascending: false })
      .limit(60);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ data });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { day_tag, completed_date, completed } = await request.json();
    if (!day_tag || !completed_date) {
      return NextResponse.json({ error: "Thiếu day_tag hoặc completed_date" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();

    if (completed) {
      const { error } = await supabase
        .from("workout_completions")
        .upsert({ day_tag, completed_date }, { onConflict: "day_tag,completed_date" });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    } else {
      const { error } = await supabase
        .from("workout_completions")
        .delete()
        .eq("day_tag", day_tag)
        .eq("completed_date", completed_date);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
