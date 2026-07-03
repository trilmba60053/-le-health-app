"use client";

import { useEffect, useMemo, useState } from "react";
import { menu, workout, stretch, shopping, getWeekStart, todayISO } from "@/lib/data";

const TABS = [
  { id: "menu", label: "🍽 Thực đơn" },
  { id: "train", label: "🏋 Tập luyện" },
  { id: "shop", label: "🛒 Mua sắm" },
  { id: "progress", label: "📈 Tiến trình" },
  { id: "stats", label: "🎯 Chỉ số" },
];

export default function Home() {
  const [tab, setTab] = useState("menu");
  const today = useMemo(() => todayISO(), []);
  const weekStart = useMemo(() => getWeekStart(), []);

  return (
    <div className="wrap">
      <header>
        <div className="eyebrow">Chống viêm · Tăng cơ · Giảm mỡ</div>
        <h1>Bảng điều khiển của <span>le</span></h1>
        <p className="sub">
          Chế độ pescetarian (cá, trứng, rau củ, trái cây) — no lâu, ổn định đường huyết, giảm thèm ăn vặt.
          Ưu tiên thực phẩm ở REWE. Dữ liệu được lưu lại theo thời gian.
        </p>
        <div className="stats">
          <div className="stat sea"><b>~135g</b><small>Đạm mục tiêu / ngày</small></div>
          <div className="stat"><b>2000–2200</b><small>Kcal / ngày</small></div>
          <div className="stat ochre"><b>7 / tuần</b><small>Buổi tập (1 ngày phục hồi)</small></div>
          <div className="stat berry"><b>75 kg</b><small>Cân nặng khởi điểm</small></div>
        </div>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className="tab"
            data-active={tab === t.id}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "menu" && <MenuPanel />}
      {tab === "train" && <TrainPanel today={today} />}
      {tab === "shop" && <ShopPanel weekStart={weekStart} />}
      {tab === "progress" && <ProgressPanel today={today} />}
      {tab === "stats" && <StatsPanel />}

      <footer>
        Ước tính dinh dưỡng chỉ mang tính tham khảo, không thay thế tư vấn y tế cá nhân.
        Điều chỉnh khẩu phần theo cảm giác no, mức tăng/giảm cân và hiệu suất tập thực tế.
      </footer>
    </div>
  );
}

function MenuPanel() {
  return (
    <section>
      <h2>Thực đơn 7 ngày</h2>
      <div className="grid">
        {menu.map((d) => (
          <div className="day" key={d.tag}>
            <div className="dtag">{d.tag}</div>
            <div className="dname">{d.name}</div>
            <div className="meal">
              <div className="lbl">Bữa trưa</div>
              <div className="txt">{d.L}</div>
              <div className="macro"><b>{d.Lp}g đạm</b> · {d.Lk} kcal</div>
            </div>
            <div className="meal">
              <div className="lbl">Bữa tối</div>
              <div className="txt">{d.D}</div>
              <div className="macro"><b>{d.Dp}g đạm</b> · {d.Dk} kcal</div>
            </div>
            <div className="meal">
              <div className="lbl">Bữa phụ</div>
              <div className="txt">{d.S}</div>
              <div className="macro"><b>{d.Sp}g đạm</b> · {d.Sk} kcal</div>
            </div>
            <div className="daytot">
              <span>Tổng ngày</span>
              <b>{d.Lp + d.Dp + d.Sp}g đạm · {d.Lk + d.Dk + d.Sk} kcal</b>
            </div>
          </div>
        ))}
      </div>
      <div className="note">
        <b>Mẹo trong tuần:</b> mỗi ngày thêm nghệ + tiêu đen vào món ăn, uống 1 tách trà xanh/matcha,
        và ~2–2.5 L nước. Cá béo (hồi/thu/mòi/trích) là nguồn omega‑3 chống viêm — cố gắng ăn ≥4 bữa cá/tuần.
      </div>
    </section>
  );
}

function TrainPanel({ today }) {
  const [done, setDone] = useState({}); // { "Thứ 2|2026-07-04": true }
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/workout")
      .then((r) => r.json())
      .then((res) => {
        const map = {};
        (res.data || []).forEach((row) => {
          map[`${row.day_tag}|${row.completed_date}`] = true;
        });
        setDone(map);
      })
      .finally(() => setLoading(false));
  }, []);

  async function toggle(dayTag) {
    const key = `${dayTag}|${today}`;
    const newVal = !done[key];
    setDone((prev) => ({ ...prev, [key]: newVal }));
    await fetch("/api/workout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ day_tag: dayTag, completed_date: today, completed: newVal }),
    });
  }

  return (
    <section>
      <h2>Lịch tập dumbbell — xoay vòng 7 ngày</h2>
      <div className="grid">
        {workout.map((w) => {
          const key = `${w.tag}|${today}`;
          const isDone = !!done[key];
          return (
            <div className={`day ${w.rest ? "rest" : ""}`} key={w.tag}>
              <div className="dtag">{w.tag}</div>
              <div className="dname">{w.name}</div>
              <ul className="ex">
                {w.ex.map((e, i) => (
                  <li key={i}><span>{e[0]}</span><span className="set">{e[1]}</span></li>
                ))}
              </ul>
              <div className="donebar">
                <button
                  data-done={isDone}
                  disabled={loading}
                  onClick={() => toggle(w.tag)}
                >
                  {isDone ? "✓ Đã hoàn thành hôm nay" : "Đánh dấu hoàn thành hôm nay"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mcard" style={{ marginTop: 16 }}>
        <h3>Giãn cơ mỗi ngày (8–10 phút)</h3>
        <ul className="ex">
          {stretch.map((s, i) => (
            <li key={i}><span>{s[0]}</span><span className="set">{s[1]}</span></li>
          ))}
        </ul>
      </div>
      <div className="note">
        <b>Vì bạn tập mỗi ngày:</b> giữ 1 ngày phục hồi chủ động (Chủ nhật), xoay nhóm cơ để không tập
        trùng nhóm 2 ngày liền, áp dụng tăng tiến (thêm tạ/rep khi thấy nhẹ). Nút &ldquo;Đánh dấu hoàn thành&rdquo;
        lưu lại theo ngày để bạn xem lịch sử ở tab Tiến trình.
      </div>
    </section>
  );
}

function ShopPanel({ weekStart }) {
  const [checked, setChecked] = useState({});
  const [loading, setLoading] = useState(true);

  const allItems = useMemo(
    () => shopping.flatMap((c) => c.items.map((it) => ({ cat: c.cat, id: it[0], name: it[1], price: it[2], deal: it[3] }))),
    []
  );
  const total = useMemo(() => allItems.reduce((s, it) => s + it.price, 0), [allItems]);

  useEffect(() => {
    fetch(`/api/shopping?week_start=${weekStart}`)
      .then((r) => r.json())
      .then((res) => {
        const map = {};
        (res.data || []).forEach((row) => { map[row.item_id] = row.checked; });
        setChecked(map);
      })
      .finally(() => setLoading(false));
  }, [weekStart]);

  async function toggle(itemId) {
    const newVal = !checked[itemId];
    setChecked((prev) => ({ ...prev, [itemId]: newVal }));
    await fetch("/api/shopping", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ week_start: weekStart, item_id: itemId, checked: newVal }),
    });
  }

  const doneCount = Object.values(checked).filter(Boolean).length;
  const spent = allItems.filter((it) => checked[it.id]).reduce((s, it) => s + it.price, 0);

  return (
    <section>
      <h2>Danh sách mua sắm — REWE</h2>
      <div className="shopbar">
        <div className="shopmeta">
          <span>Đã mua: <b>{doneCount}</b> / {allItems.length} món</span>
          <span>Còn lại: <b>€{(total - spent).toFixed(2)}</b> · Tổng ước tính: <b>€{total.toFixed(2)}</b></span>
        </div>
        <div className="prog"><i style={{ width: `${allItems.length ? (doneCount / allItems.length) * 100 : 0}%` }} /></div>
        <div className="shopmeta"><span>⭐ = mặt hàng thường có khuyến mãi (Angebote) · Tuần: {weekStart}</span></div>
      </div>

      {shopping.map((c) => (
        <div className="cat" key={c.cat}>
          <h3>{c.cat}</h3>
          {c.items.map((it) => {
            const [id, name, price, deal] = it;
            const isDone = !!checked[id];
            return (
              <label className={`item ${isDone ? "done" : ""}`} key={id}>
                <input type="checkbox" checked={isDone} disabled={loading} onChange={() => toggle(id)} />
                <span className="name">{name}</span>
                {deal && <span className="deal">⭐ Angebot</span>}
                <span className="price">€{price.toFixed(2)}</span>
              </label>
            );
          })}
        </div>
      ))}

      <div className="note">
        <b>Lưu ý giá:</b> các con số là ước tính — kiểm tra Angebote thực tế trong app REWE / Prospekt.
        Danh sách này reset theo tuần (dựa vào ngày thứ Hai của tuần hiện tại).
      </div>
    </section>
  );
}

function ProgressPanel({ today }) {
  const [logs, setLogs] = useState([]);
  const [weight, setWeight] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);

  function load() {
    setLoading(true);
    fetch("/api/weight")
      .then((r) => r.json())
      .then((res) => setLogs(res.data || []))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function addEntry(e) {
    e.preventDefault();
    if (!weight) return;
    setMsg(null);
    const res = await fetch("/api/weight", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weight_kg: weight, logged_at: today, note }),
    });
    const json = await res.json();
    if (json.error) {
      setMsg({ type: "err", text: "Lỗi: " + json.error });
    } else {
      setMsg({ type: "ok", text: "Đã lưu cân nặng hôm nay." });
      setWeight("");
      setNote("");
      load();
    }
  }

  async function removeEntry(id) {
    await fetch("/api/weight", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  const last8 = logs.slice(-8);
  const chart = useMemo(() => buildSparkline(last8), [last8]);

  return (
    <section>
      <h2>Tiến trình cân nặng</h2>

      <form className="wform" onSubmit={addEntry}>
        <label>
          Cân nặng hôm nay (kg)
          <input
            type="number" step="0.1" min="30" max="250"
            value={weight} onChange={(e) => setWeight(e.target.value)}
            placeholder="75.0" required
          />
        </label>
        <label>
          Ghi chú (tùy chọn)
          <input
            type="text" value={note} onChange={(e) => setNote(e.target.value)}
            placeholder="vd: sau khi tập"
          />
        </label>
        <button type="submit" disabled={loading}>Lưu</button>
      </form>

      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}

      <div className="mcard">
        <h3>Biểu đồ 8 lần đo gần nhất</h3>
        {last8.length >= 2 ? (
          <div dangerouslySetInnerHTML={{ __html: chart }} />
        ) : (
          <p className="sub">Cần ít nhất 2 lần ghi nhận để vẽ biểu đồ.</p>
        )}
      </div>

      <div className="mcard">
        <h3>Lịch sử</h3>
        {logs.length === 0 && !loading && <p className="sub">Chưa có dữ liệu. Nhập cân nặng đầu tiên ở trên.</p>}
        <ul className="hist">
          {[...logs].reverse().map((l) => (
            <li key={l.id}>
              <span>{l.logged_at} — <b>{l.weight_kg} kg</b> {l.note ? `(${l.note})` : ""}</span>
              <button className="del" onClick={() => removeEntry(l.id)}>Xóa</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function buildSparkline(points) {
  const w = 600, h = 160, pad = 24;
  const values = points.map((p) => Number(p.weight_kg));
  const min = Math.min(...values) - 0.5;
  const max = Math.max(...values) + 0.5;
  const range = max - min || 1;
  const stepX = (w - pad * 2) / (values.length - 1);

  const coords = values.map((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    return [x, y];
  });

  const path = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(" ");
  const dots = coords.map((c) => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="4" fill="#0E7C6B" />`).join("");
  const labels = points.map((p, i) => {
    const x = pad + i * stepX;
    return `<text x="${x}" y="${h - 4}" font-size="9" fill="#4A5F58" text-anchor="middle">${p.logged_at.slice(5)}</text>`;
  }).join("");

  return `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;font-family:Inter,sans-serif">
      <path d="${path}" fill="none" stroke="#0E7C6B" stroke-width="2.5" />
      ${dots}
      ${labels}
    </svg>
  `;
}

function StatsPanel() {
  return (
    <section>
      <h2>Chỉ số & mục tiêu</h2>
      <div className="mcard">
        <h3>Mục tiêu dinh dưỡng</h3>
        <div className="goal"><span className="g">Đạm</span><span>~130–150 g/ngày (1.6–2.0 g/kg) — chia đều 2 bữa + 1 bữa phụ để tăng cơ.</span></div>
        <div className="goal"><span className="g">Năng lượng</span><span>~2000–2200 kcal — quanh mức duy trì để tái cấu trúc cơ thể.</span></div>
        <div className="goal"><span className="g">Đường</span><span>Chọn müsli/sữa chua ít đường; trái cây & berry thay đồ ngọt.</span></div>
        <div className="goal"><span className="g">Chất béo tốt</span><span>Omega‑3 từ cá béo, dầu ô liu, óc chó, hạt lanh/chia.</span></div>
      </div>
      <div className="mcard">
        <h3>Thực phẩm chức năng</h3>
        <div className="goal"><span className="g">Omega-3</span><span>1–2g/ngày, cùng bữa tối.</span></div>
        <div className="goal"><span className="g">B12</span><span>500–1000mcg, buổi sáng lúc đói.</span></div>
        <div className="goal"><span className="g">Magnesium</span><span>300–400mg, buổi tối trước ngủ.</span></div>
        <div className="goal"><span className="g">Creatine</span><span>3–5g/ngày, đều đặn kể cả ngày nghỉ.</span></div>
        <div className="goal"><span className="g">Whey</span><span>25–35g sau khi tập, để bù đạm.</span></div>
      </div>
      <div className="mcard">
        <h3>Nhóm thực phẩm chống viêm ưu tiên</h3>
        <span className="pill">Cá béo omega‑3</span><span className="pill">Berry</span><span className="pill">Rau lá xanh</span>
        <span className="pill">Nghệ + tiêu đen</span><span className="pill">Gừng</span><span className="pill">Tỏi</span>
        <span className="pill">Dầu ô liu</span><span className="pill">Trà xanh / matcha</span>
        <span className="pill">Óc chó · hạt lanh · chia</span><span className="pill">Đồ lên men</span>
      </div>
    </section>
  );
}
