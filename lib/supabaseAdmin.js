import { createClient } from "@supabase/supabase-js";

// Chỉ được import file này trong app/api/** (phía server).
// Không bao giờ import trong component client, vì service_role key
// có toàn quyền đọc/ghi và không được lộ ra trình duyệt.
export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Thiếu SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY trong biến môi trường."
    );
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}
