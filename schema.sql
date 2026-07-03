-- Chạy toàn bộ file này trong Supabase: SQL Editor -> New query -> Run

create table if not exists weight_logs (
  id bigint generated always as identity primary key,
  logged_at date not null default current_date,
  weight_kg numeric(5,2) not null,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists workout_completions (
  id bigint generated always as identity primary key,
  day_tag text not null,
  completed_date date not null,
  created_at timestamptz not null default now(),
  unique (day_tag, completed_date)
);

create table if not exists shopping_state (
  id bigint generated always as identity primary key,
  week_start date not null,
  item_id text not null,
  checked boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (week_start, item_id)
);

-- Bật Row Level Security nhưng KHÔNG thêm policy nào.
-- Nghĩa là: chỉ server (dùng service_role key) mới đọc/ghi được,
-- khóa public (anon) không thể truy cập trực tiếp dữ liệu này.
alter table weight_logs enable row level security;
alter table workout_completions enable row level security;
alter table shopping_state enable row level security;
