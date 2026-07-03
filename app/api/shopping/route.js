import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const weekStart = searchParams.get("week_start");
    if (!weekStart) {
      return NextResponse.json({ error: "Thiếu tham số week_start" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("shopping_state")
      .select("*")
      .eq("week_start", weekStart);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ data });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { week_start, item_id, checked } = await request.json();
    if (!week_start || !item_id) {
      return NextResponse.json({ error: "Thiếu week_start hoặc item_id" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase
      .from("shopping_state")
      .upsert(
        { week_start, item_id, checked: !!checked, updated_at: new Date().toISOString() },
        { onConflict: "week_start,item_id" }
      );

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
