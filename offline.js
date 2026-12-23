/* Cltch offline test mode
   A pretend Supabase that keeps everything in this browser (localStorage).
   It only loads when there's no internet, or when the link ends in ?offline.
   Nothing here touches the real database or the real site. */
(function () {
  const KEY = "cltch-offline-db";
  const fresh = () => ({
    profile: { id: "offline-user", nickname: "Rachel", year_level: 7, coins: 0, bio: "Offline test mode", avatar: "🦊", avatar_bg: "#FACC15", onboarded: true, good_at: [], bad_at: [], heard_from: "", learn_style: "" },
    answers: [],
    game_scores: []
  });
  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { db = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  const now = () => new Date().toISOString();

  // same coin rules as the real database
  const coinsFor = (game, s) => ({
    penalty: s * 2 + (s === 5 ? 10 : 0),
    blitz: Math.min(30, Math.floor(s / 20)),
    match: 8 + (s <= 9 ? 4 : 0),
    quiz: s + (s === 10 ? 5 : 0),
    survival: Math.min(25, s)
  })[game] || 0;

  function query(table) {
    const st = { filters: [], limit: null, order: null, op: "select", payload: null, count: false, head: false };
    const run = () => {
      if (st.op === "update") {
        if (table === "profiles") { Object.assign(db.profile, st.payload); save(); }
        return { data: null, error: null };
      }
      if (st.op === "insert") {
        const rows = Array.isArray(st.payload) ? st.payload : [st.payload];
        rows.forEach(r => {
          const row = Object.assign({ id: Math.random().toString(36).slice(2), created_at: now() }, r);
          if (table === "game_scores") { row.coins_awarded = coinsFor(row.game, row.score); db.profile.coins += row.coins_awarded; }
          if (db[table]) db[table].push(row);
        });
        save();
        return { data: null, error: null };
      }
      if (table === "profiles") return { data: Object.assign({}, db.profile), error: null };
      let rows = (db[table] || []).slice();
      st.filters.forEach(([k, op, v]) => {
        rows = rows.filter(r => op === "eq" ? r[k] === v : op === "gte" ? String(r[k]) >= String(v) : op === "like" ? String(r[k] || "").startsWith(String(v).replace(/%$/, "")) : true);
      });
      if (st.order) rows.sort((a, b) => (a[st.order.k] < b[st.order.k] ? -1 : 1) * (st.order.asc ? 1 : -1));
      if (st.limit != null) rows = rows.slice(0, st.limit);
      if (st.head) return { data: null, count: rows.length, error: null };
      return { data: rows, count: rows.length, error: null };
    };
    const q = {
      select(cols, opts) { if (opts && opts.head) st.head = true; return q; },
      eq(k, v) { if (table !== "profiles") st.filters.push([k, "eq", v]); return q; },
      gte(k, v) { st.filters.push([k, "gte", v]); return q; },
      like(k, v) { st.filters.push([k, "like", v]); return q; },
      order(k, o) { st.order = { k, asc: !(o && o.ascending === false) }; return q; },
      limit(n) { st.limit = n; return q; },
      update(p) { st.op = "update"; st.payload = p; return q; },
      insert(p) { st.op = "insert"; st.payload = p; return Promise.resolve(run()); },
      maybeSingle() { return Promise.resolve(run()); },
      then(ok, bad) { return Promise.resolve(run()).then(ok, bad); }
    };
    return q;
  }

  function leaderboard(g) {
    const scores = db.game_scores.filter(r => r.game === g).map(r => r.score);
    if (!scores.length) return [];
    const best = g === "match" ? Math.min(...scores) : Math.max(...scores);
    const p = db.profile;
    return [{ nickname: p.nickname, avatar: p.avatar, avatar_bg: p.avatar_bg, bio: p.bio, best, me: true }];
  }

  const user = { id: "offline-user", created_at: "2026-01-01T00:00:00Z", user_metadata: { nickname: "Rachel" } };
  window.CLTCH_OFFLINE = true;
  window.supabase = {
    createClient: () => ({
      auth: {
        onAuthStateChange(cb) { setTimeout(() => cb("SIGNED_IN", { user }), 0); return { data: { subscription: { unsubscribe() {} } } }; },
        getSession: async () => ({ data: { session: { user } } }),
        signInWithPassword: async () => ({ data: { user, session: { user } }, error: null }),
        signUp: async () => ({ data: { user, session: { user } }, error: null }),
        signOut: async () => { location.reload(); return { error: null }; }
      },
      from: query,
      rpc: async (name, args) => ({ data: name === "leaderboard" ? leaderboard(args && args.g) : [], error: null })
    })
  };

  // banner so you always know you're in test mode
  window.addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("div");
    b.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:9999;background:#111;color:#fff;font:600 12px system-ui;padding:8px 12px;border-radius:99px;display:flex;gap:10px;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,.25)";
    b.innerHTML = '📴 Offline test mode <button style="all:unset;cursor:pointer;text-decoration:underline">Reset test data</button>';
    b.querySelector("button").onclick = () => { if (confirm("Reset all offline test data?")) { localStorage.removeItem(KEY); location.reload(); } };
    document.body.appendChild(b);
  });
})();
