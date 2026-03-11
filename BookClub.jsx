import { useState, useMemo, useEffect } from "react";

// ── static data ───────────────────────────────────────────────────────────────

const MEMBERS = [
  { id: 1, name: "Maya",   avatar: "M", color: "#c084fc" },
  { id: 2, name: "Jordan", avatar: "J", color: "#67e8f9" },
  { id: 3, name: "Priya",  avatar: "P", color: "#86efac" },
  { id: 4, name: "Sam",    avatar: "S", color: "#fda4af" },
  { id: 5, name: "Alex",   avatar: "A", color: "#fcd34d" },
];

const CURRENT_READING = {
  id: 0, title: "The Heaven & Earth Grocery Store", author: "James McBride",
  cover: "https://covers.openlibrary.org/b/id/13711999-L.jpg",
  year: 2023, pages: 385,
  genres: ["Historical Fiction", "Literary Fiction"],
  awards: ["National Book Award Finalist 2023", "Goodreads Choice 2023"],
  nytBestseller: true, hardcoverRating: 4.4, hardcoverReviews: 98231,
  hardcoverMoods: ["Rich", "Warm", "Community-driven"],
  topReview: "McBride weaves together a whole community with tenderness and wit. An absolute joy.",
  meetingDate: "Mar 22",
  library: { totalCopies: 14, availableNow: 2, checkedOut: 12, holdsInQueue: 9, availableBranches: ["Central Library", "Belmont"], estimatedWait: "2–3 weeks" },
};

const INIT_PICKS = [
  {
    id: 1, title: "Orbital", author: "Samantha Harvey",
    cover: "https://covers.openlibrary.org/b/id/14627145-L.jpg",
    year: 2023, pages: 136,
    genres: ["Literary Fiction", "Science Fiction"],
    awards: ["Booker Prize 2024", "Women's Prize 2024"],
    nytBestseller: true, hardcoverRating: 4.1, hardcoverReviews: 3842,
    hardcoverMoods: ["Contemplative", "Lyrical", "Quiet"],
    topReview: "A meditation on Earth seen from above — utterly unlike anything I've read. The prose is crystalline.",
    library: { totalCopies: 9, availableNow: 2, checkedOut: 7, holdsInQueue: 18, availableBranches: ["Central Library", "Belmont"], estimatedWait: "5–7 weeks" },
  },
  {
    id: 2, title: "James", author: "Percival Everett",
    cover: "https://covers.openlibrary.org/b/id/14882458-L.jpg",
    year: 2024, pages: 320,
    genres: ["Historical Fiction", "Literary Fiction"],
    awards: ["Pulitzer Prize 2025", "National Book Award 2024"],
    nytBestseller: true, hardcoverRating: 4.4, hardcoverReviews: 12903,
    hardcoverMoods: ["Tense", "Powerful", "Thought-provoking"],
    topReview: "Everett reimagines Huckleberry Finn from Jim's perspective with devastating brilliance.",
    library: { totalCopies: 14, availableNow: 0, checkedOut: 14, holdsInQueue: 47, availableBranches: [], estimatedWait: "12–14 weeks" },
  },
  {
    id: 3, title: "The Women", author: "Kristin Hannah",
    cover: "https://covers.openlibrary.org/b/id/14781590-L.jpg",
    year: 2024, pages: 480,
    genres: ["Historical Fiction", "War Fiction"],
    awards: [],
    nytBestseller: true, hardcoverRating: 4.6, hardcoverReviews: 89214,
    hardcoverMoods: ["Emotional", "Gripping", "Inspiring"],
    topReview: "Hannah at her absolute best. I cried three times and recommended it to everyone I know.",
    library: { totalCopies: 22, availableNow: 5, checkedOut: 17, holdsInQueue: 31, availableBranches: ["Central Library", "Hollywood", "Sellwood", "St. Johns", "Woodstock"], estimatedWait: "6–8 weeks" },
  },
  {
    id: 4, title: "All Fours", author: "Miranda July",
    cover: "https://covers.openlibrary.org/b/id/14930672-L.jpg",
    year: 2024, pages: 352,
    genres: ["Literary Fiction", "Women's Fiction"],
    awards: ["Kirkus Prize Finalist 2024"],
    nytBestseller: false, hardcoverRating: 3.8, hardcoverReviews: 28741,
    hardcoverMoods: ["Weird", "Intimate", "Daring"],
    topReview: "Uncomfortably honest and deeply strange in the best possible way. July writes like no one else.",
    library: { totalCopies: 8, availableNow: 3, checkedOut: 5, holdsInQueue: 9, availableBranches: ["Central Library", "Belmont", "Hillsdale"], estimatedWait: "2–3 weeks" },
  },
];

const INIT_BACKLOG = [
  {
    id: 201, title: "The Covenant of Water", author: "Abraham Verghese",
    cover: "https://covers.openlibrary.org/b/id/13617246-L.jpg",
    year: 2023, pages: 736, genres: ["Literary Fiction", "Family Saga"],
    awards: ["Oprah's Book Club 2023"],
    nytBestseller: true, hardcoverRating: 4.5, hardcoverReviews: 42819,
    hardcoverMoods: ["Sweeping", "Emotional", "Vivid"],
    topReview: "A multigenerational masterpiece. Verghese writes like a surgeon and a poet simultaneously.",
    suggestedBy: 2,
    library: { totalCopies: 10, availableNow: 3, checkedOut: 7, holdsInQueue: 11, availableBranches: ["Central Library", "Belmont", "Hollywood"], estimatedWait: "3–4 weeks" },
  },
  {
    id: 202, title: "Fourth Wing", author: "Rebecca Yarros",
    cover: "https://covers.openlibrary.org/b/id/13721073-L.jpg",
    year: 2023, pages: 517, genres: ["Fantasy", "Romance"],
    awards: [],
    nytBestseller: true, hardcoverRating: 4.1, hardcoverReviews: 521034,
    hardcoverMoods: ["Addictive", "Romantic", "Action-packed"],
    topReview: "I didn't expect to devour this in two days but here we are. Dragons + romance = yes.",
    suggestedBy: 4,
    library: { totalCopies: 20, availableNow: 0, checkedOut: 20, holdsInQueue: 89, availableBranches: [], estimatedWait: "18–22 weeks" },
  },
  {
    id: 203, title: "The God of the Woods", author: "Liz Moore",
    cover: "https://covers.openlibrary.org/b/id/14733211-L.jpg",
    year: 2024, pages: 480, genres: ["Mystery", "Literary Fiction"],
    awards: [],
    nytBestseller: true, hardcoverRating: 4.0, hardcoverReviews: 87234,
    hardcoverMoods: ["Suspenseful", "Atmospheric", "Dark"],
    topReview: "A slow-burn literary mystery set in the Adirondacks. Genuinely unputdownable.",
    suggestedBy: 1,
    library: { totalCopies: 12, availableNow: 1, checkedOut: 11, holdsInQueue: 22, availableBranches: ["Belmont"], estimatedWait: "4–5 weeks" },
  },
  {
    id: 204, title: "Intermezzo", author: "Sally Rooney",
    cover: "https://covers.openlibrary.org/b/id/14921083-L.jpg",
    year: 2024, pages: 464, genres: ["Literary Fiction", "Contemporary"],
    awards: [],
    nytBestseller: true, hardcoverRating: 3.7, hardcoverReviews: 63412,
    hardcoverMoods: ["Introspective", "Melancholy", "Smart"],
    topReview: "Rooney's most ambitious novel. Two grieving brothers figuring out how to love.",
    suggestedBy: 3,
    library: { totalCopies: 15, availableNow: 4, checkedOut: 11, holdsInQueue: 19, availableBranches: ["Central Library", "Belmont", "Hillsdale", "Woodstock"], estimatedWait: "4–5 weeks" },
  },
  {
    id: 205, title: "Small Things Like These", author: "Claire Keegan",
    cover: "https://covers.openlibrary.org/b/id/12506089-L.jpg",
    year: 2021, pages: 120, genres: ["Literary Fiction", "Historical Fiction"],
    awards: ["Booker Prize Shortlist 2022"],
    nytBestseller: false, hardcoverRating: 4.3, hardcoverReviews: 39018,
    hardcoverMoods: ["Quiet", "Devastating", "Moral"],
    topReview: "120 pages that hit harder than most 500-page novels. A masterclass in restraint.",
    suggestedBy: 5,
    library: { totalCopies: 7, availableNow: 5, checkedOut: 2, holdsInQueue: 3, availableBranches: ["Central Library", "Belmont", "Hollywood", "Sellwood", "Woodstock"], estimatedWait: "< 1 week" },
  },
];

const ALREADY_READ = [
  {
    id: 101, title: "Demon Copperhead", author: "Barbara Kingsolver",
    cover: "https://covers.openlibrary.org/b/id/13183040-L.jpg",
    year: 2022, pages: 560, genres: ["Literary Fiction", "Historical Fiction"],
    awards: ["Pulitzer Prize 2023"],
    nytBestseller: true, hardcoverRating: 4.3, hardcoverReviews: 54821,
    hardcoverMoods: ["Devastating", "Immersive", "Epic"],
    topReview: "Kingsolver's best yet. A modern David Copperfield set in Appalachia that will break and remake your heart.",
    readDate: "Jan 2024", clubRating: 4.5,
    library: { totalCopies: 11, availableNow: 4, checkedOut: 7, holdsInQueue: 6, availableBranches: ["Central Library", "Belmont", "Hollywood", "Woodstock"], estimatedWait: "1–2 weeks" },
  },
  {
    id: 102, title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin",
    cover: "https://covers.openlibrary.org/b/id/12999931-L.jpg",
    year: 2022, pages: 480, genres: ["Literary Fiction", "Contemporary"],
    awards: ["Goodreads Choice Award 2022"],
    nytBestseller: true, hardcoverRating: 4.2, hardcoverReviews: 312048,
    hardcoverMoods: ["Nostalgic", "Emotional", "Creative"],
    topReview: "A love story about creation and collaboration. What it means to truly know someone.",
    readDate: "Oct 2023", clubRating: 4.8,
    library: { totalCopies: 18, availableNow: 6, checkedOut: 12, holdsInQueue: 14, availableBranches: ["Central Library", "Belmont", "Hollywood", "St. Johns", "Hillsdale", "Woodstock"], estimatedWait: "2–3 weeks" },
  },
  {
    id: 103, title: "Lessons in Chemistry", author: "Bonnie Garmus",
    cover: "https://covers.openlibrary.org/b/id/12688302-L.jpg",
    year: 2022, pages: 390, genres: ["Historical Fiction", "Humor"],
    awards: ["Goodreads Choice Award 2022"],
    nytBestseller: true, hardcoverRating: 4.4, hardcoverReviews: 289031,
    hardcoverMoods: ["Funny", "Empowering", "Charming"],
    topReview: "Hilarious and warm and quietly furious. One of those rare books everyone actually loved.",
    readDate: "Jul 2023", clubRating: 4.6,
    library: { totalCopies: 16, availableNow: 7, checkedOut: 9, holdsInQueue: 8, availableBranches: ["Central Library", "Belmont", "Hollywood", "Sellwood", "St. Johns"], estimatedWait: "1–2 weeks" },
  },
];

const MEETINGS = [
  { date: "Mar 22", time: "7:00 PM", location: "Priya's place", book: "The Heaven & Earth Grocery Store" },
  { date: "Apr 19", time: "7:00 PM", location: "TBD", book: "Next pick (TBD)" },
];

const INIT_VOTES = { 1: [1, 3, 5], 2: [2, 4, 5], 3: [1, 2, 3, 4], 4: [3, 5] };

// ── The shared club password ──────────────────────────────────────────────────
// In Lovable/Vite, store this as an env variable: VITE_CLUB_PASSWORD
// and reference it as: import.meta.env.VITE_CLUB_PASSWORD
// For now it's hardcoded here as a placeholder — change before deploying!
const CLUB_PASSWORD = import.meta?.env?.VITE_CLUB_PASSWORD || "shelfie2024";

const LS_AUTH_KEY  = "ch_authed";    // localStorage key for password session
const LS_MEMBER_KEY = "ch_member";  // localStorage key for chosen member id

// ── helpers ───────────────────────────────────────────────────────────────────

function getMember(id) { return MEMBERS.find(m => m.id === id); }

// ── primitive components ──────────────────────────────────────────────────────

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ color: "#f59e0b", letterSpacing: "1px", fontSize: "13px" }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
      <span style={{ color: "#94a3b8", marginLeft: "6px", fontSize: "12px" }}>{rating.toFixed(1)}</span>
    </span>
  );
}

function Tag({ children, color = "#94a3b8", bg = "rgba(100,116,139,0.2)" }) {
  return (
    <span style={{ background: bg, color, fontSize: "10px", padding: "2px 7px", borderRadius: "4px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.03em", whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

function MemberAvatar({ id, size = 26, dim = false }) {
  const m = getMember(id);
  if (!m) return null;
  return (
    <div title={m.name} style={{
      width: size, height: size, borderRadius: "50%",
      background: dim ? "rgba(148,163,184,0.1)" : m.color,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.38, fontWeight: 700,
      color: dim ? "#334155" : "#0f172a",
      border: `1px solid ${dim ? "rgba(148,163,184,0.2)" : "transparent"}`,
      fontFamily: "'DM Mono', monospace", flexShrink: 0,
    }}>{m.avatar}</div>
  );
}

function AvailabilityPill({ library, compact }) {
  const { availableNow, totalCopies, holdsInQueue, estimatedWait, availableBranches } = library;
  const ok = availableNow > 0;
  if (compact) return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "4px",
      background: ok ? "rgba(134,239,172,0.12)" : "rgba(253,164,175,0.1)",
      border: `1px solid ${ok ? "rgba(134,239,172,0.3)" : "rgba(253,164,175,0.25)"}`,
      borderRadius: "6px", padding: "2px 7px",
      color: ok ? "#86efac" : "#fda4af", fontSize: "10px",
      fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap",
    }}>{ok ? `✓ ${availableNow} avail.` : `⏳ ${holdsInQueue} holds`}</span>
  );
  return (
    <div style={{
      background: ok ? "rgba(134,239,172,0.07)" : "rgba(253,164,175,0.07)",
      border: `1px solid ${ok ? "rgba(134,239,172,0.22)" : "rgba(253,164,175,0.22)"}`,
      borderRadius: "10px", padding: "10px 13px", marginTop: "12px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "4px" }}>
        <span style={{ fontSize: "12px" }}>{ok ? "✅" : "⏳"}</span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", color: ok ? "#86efac" : "#fda4af", fontWeight: 600, letterSpacing: "0.07em" }}>
          {ok ? `${availableNow} of ${totalCopies} AVAILABLE NOW` : `ALL ${totalCopies} COPIES CHECKED OUT`}
        </span>
      </div>
      {ok
        ? <div style={{ color: "#94a3b8", fontSize: "11px" }}>📍 {availableBranches.slice(0, 2).join(", ")}{availableBranches.length > 2 ? ` +${availableBranches.length - 2} more` : ""}</div>
        : <div style={{ color: "#94a3b8", fontSize: "11px" }}>🕐 {holdsInQueue} holds · Est. wait: {estimatedWait}</div>
      }
    </div>
  );
}

function Panel({ title, children, action }) {
  return (
    <div style={{ background: "rgba(15,23,42,0.7)", border: "1px solid rgba(148,163,184,0.12)", borderRadius: "16px", padding: "18px", backdropFilter: "blur(12px)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <h3 style={{ margin: 0, fontFamily: "'Playfair Display', serif", color: "#f1f5f9", fontSize: "15px" }}>{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

function MembersPanel({ activeMemberId }) {
  return (
    <Panel title="Members">
      <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
        {MEMBERS.map(m => (
          <div key={m.id} style={{ display: "flex", alignItems: "center", gap: "9px" }}>
            <MemberAvatar id={m.id} size={30} />
            <span style={{ color: "#94a3b8", fontSize: "12px", fontFamily: "'DM Mono', monospace" }}>{m.name}</span>
            {m.id === activeMemberId && (
              <span style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>← you</span>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}

// ── PasswordScreen ────────────────────────────────────────────────────────────

function PasswordScreen({ onSuccess }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const attempt = () => {
    if (value === CLUB_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setTimeout(() => setError(false), 2000);
      setValue("");
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") attempt();
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080f1e",
      backgroundImage: "radial-gradient(ellipse at 20% 10%, rgba(88,28,135,0.22) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(14,116,144,0.13) 0%, transparent 50%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Mono', monospace",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-8px); }
          40%       { transform: translateX(8px); }
          60%       { transform: translateX(-5px); }
          80%       { transform: translateX(5px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{
        width: "100%", maxWidth: "380px", padding: "0 24px",
        animation: "fadeUp 0.5s ease both",
      }}>
        {/* Logo / title */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ fontSize: "32px", marginBottom: "12px" }}>📚</div>
          <h1 style={{
            margin: "0 0 6px",
            fontFamily: "'Playfair Display', serif",
            fontSize: "26px", fontWeight: 700,
            color: "#f1f5f9", letterSpacing: "-0.02em",
          }}>chapter &amp; hold</h1>
          <div style={{ color: "#475569", fontSize: "10px", letterSpacing: "0.18em" }}>
            MULTNOMAH COUNTY · PORTLAND BOOK CLUB
          </div>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(15,23,42,0.8)",
          border: `1px solid ${error ? "rgba(253,164,175,0.4)" : "rgba(148,163,184,0.14)"}`,
          borderRadius: "18px", padding: "28px",
          backdropFilter: "blur(16px)",
          animation: shake ? "shake 0.45s ease" : "none",
          transition: "border-color 0.3s",
          boxShadow: error
            ? "0 0 30px rgba(253,164,175,0.08)"
            : "0 0 30px rgba(192,132,252,0.06)",
        }}>
          <div style={{ color: "#64748b", fontSize: "11px", letterSpacing: "0.1em", marginBottom: "14px" }}>
            ENTER CLUB PASSWORD
          </div>

          <input
            autoFocus
            type="password"
            value={value}
            onChange={e => { setValue(e.target.value); setError(false); }}
            onKeyDown={handleKey}
            placeholder="••••••••"
            style={{
              width: "100%", boxSizing: "border-box",
              background: "rgba(8,15,30,0.6)",
              border: `1px solid ${error ? "rgba(253,164,175,0.4)" : "rgba(148,163,184,0.15)"}`,
              borderRadius: "10px", padding: "12px 14px",
              color: error ? "#fda4af" : "#e2e8f0",
              fontSize: "18px", fontFamily: "'DM Mono', monospace",
              outline: "none", letterSpacing: "0.2em",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onFocus={e => { if (!error) e.target.style.borderColor = "rgba(192,132,252,0.4)"; }}
            onBlur={e => { if (!error) e.target.style.borderColor = "rgba(148,163,184,0.15)"; }}
          />

          {error && (
            <div style={{
              color: "#fda4af", fontSize: "11px", marginTop: "8px",
              fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em",
            }}>
              ✕ incorrect password
            </div>
          )}

          <button
            onClick={attempt}
            style={{
              width: "100%", marginTop: "16px",
              background: "linear-gradient(135deg, rgba(192,132,252,0.2), rgba(103,232,249,0.1))",
              border: "1px solid rgba(192,132,252,0.35)",
              borderRadius: "10px", padding: "12px",
              color: "#c084fc", fontSize: "12px",
              fontFamily: "'DM Mono', monospace",
              letterSpacing: "0.1em", cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "linear-gradient(135deg, rgba(192,132,252,0.3), rgba(103,232,249,0.15))"; e.currentTarget.style.borderColor = "rgba(192,132,252,0.55)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "linear-gradient(135deg, rgba(192,132,252,0.2), rgba(103,232,249,0.1))"; e.currentTarget.style.borderColor = "rgba(192,132,252,0.35)"; }}
          >
            ENTER →
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: "20px", color: "#1e293b", fontSize: "10px", letterSpacing: "0.08em" }}>
          members only · ask your club host for the password
        </div>
      </div>
    </div>
  );
}

// ── MemberPicker ──────────────────────────────────────────────────────────────

function MemberPicker({ onPick }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080f1e",
      backgroundImage: "radial-gradient(ellipse at 20% 10%, rgba(88,28,135,0.22) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(14,116,144,0.13) 0%, transparent 50%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Mono', monospace",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.88) translateY(10px); }
          60%  { transform: scale(1.04) translateY(-2px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>

      <div style={{
        width: "100%", maxWidth: "420px", padding: "0 24px",
        animation: "fadeUp 0.5s ease both",
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ fontSize: "32px", marginBottom: "12px" }}>👋</div>
          <h1 style={{
            margin: "0 0 8px",
            fontFamily: "'Playfair Display', serif",
            fontSize: "24px", fontWeight: 700,
            color: "#f1f5f9", letterSpacing: "-0.02em",
          }}>Who are you?</h1>
          <div style={{ color: "#475569", fontSize: "11px", letterSpacing: "0.08em", lineHeight: 1.6 }}>
            Pick your name so the club knows it's you.
            <br />
            <span style={{ color: "#334155" }}>This stays saved on your device.</span>
          </div>
        </div>

        {/* Member buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {MEMBERS.map((m, i) => (
            <button
              key={m.id}
              onClick={() => onPick(m.id)}
              onMouseEnter={() => setHovered(m.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "flex", alignItems: "center", gap: "14px",
                background: hovered === m.id
                  ? `rgba(${hexToRgb(m.color)}, 0.12)`
                  : "rgba(15,23,42,0.7)",
                border: `1px solid ${hovered === m.id
                  ? `rgba(${hexToRgb(m.color)}, 0.45)`
                  : "rgba(148,163,184,0.12)"}`,
                borderRadius: "14px", padding: "14px 18px",
                cursor: "pointer", textAlign: "left",
                transition: "all 0.18s ease",
                transform: hovered === m.id ? "translateX(4px)" : "translateX(0)",
                animation: `popIn 0.4s ease both`,
                animationDelay: `${i * 0.07}s`,
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Avatar */}
              <div style={{
                width: "42px", height: "42px", borderRadius: "50%",
                background: m.color,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px", fontWeight: 700, color: "#0f172a",
                fontFamily: "'DM Mono', monospace", flexShrink: 0,
                boxShadow: hovered === m.id ? `0 0 16px rgba(${hexToRgb(m.color)}, 0.5)` : "none",
                transition: "box-shadow 0.2s",
              }}>{m.avatar}</div>

              {/* Name */}
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "18px", fontWeight: 700,
                color: hovered === m.id ? "#f1f5f9" : "#94a3b8",
                transition: "color 0.18s",
              }}>{m.name}</span>

              {/* Arrow */}
              <span style={{
                marginLeft: "auto",
                color: hovered === m.id ? m.color : "#1e293b",
                fontSize: "16px",
                transition: "color 0.18s, transform 0.18s",
                transform: hovered === m.id ? "translateX(3px)" : "translateX(0)",
              }}>→</span>
            </button>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "24px", color: "#1e293b", fontSize: "10px", letterSpacing: "0.06em" }}>
          you can switch later by clearing your browser data
        </div>
      </div>
    </div>
  );
}

// Small helper to convert hex color to "r,g,b" for rgba() usage
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

// ── CurrentlyReadingHero ──────────────────────────────────────────────────────

function CurrentlyReadingHero({ book }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={{
      position: "relative", borderRadius: "20px", overflow: "hidden", marginBottom: "28px",
      background: "linear-gradient(135deg, rgba(30,14,60,0.95) 0%, rgba(10,30,50,0.95) 100%)",
      border: "1px solid rgba(192,132,252,0.25)",
      boxShadow: "0 0 40px rgba(192,132,252,0.08)",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(192,132,252,0.6), rgba(103,232,249,0.4), transparent)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(192,132,252,0.2), transparent)" }} />

      <div style={{ padding: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "18px" }}>
          <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#86efac", boxShadow: "0 0 6px #86efac", animation: "pulse 2s infinite" }} />
          <span style={{ color: "#86efac", fontSize: "10px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.18em", fontWeight: 600 }}>CURRENTLY READING</span>
          <span style={{ color: "#334155", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>· next meeting {book.meetingDate}</span>
        </div>

        <div style={{ display: "flex", gap: "22px", alignItems: "flex-start" }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{ position: "absolute", inset: "-4px", borderRadius: "10px", background: "radial-gradient(rgba(192,132,252,0.3), transparent 70%)", filter: "blur(8px)" }} />
            <img src={book.cover} alt={book.title}
              style={{ position: "relative", width: "90px", height: "135px", objectFit: "cover", borderRadius: "8px", background: "#1e293b", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}
              onError={e => { e.target.style.background = "#1e293b"; e.target.src = ""; }} />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ margin: "0 0 4px", fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#f8fafc", lineHeight: 1.15, letterSpacing: "-0.01em" }}>
              {book.title}
            </h2>
            <div style={{ color: "#94a3b8", fontSize: "13px", fontFamily: "'DM Mono', monospace", marginBottom: "12px" }}>
              {book.author} · {book.year} · {book.pages}p
            </div>
            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginBottom: "10px" }}>
              {book.genres.map(g => <Tag key={g}>{g}</Tag>)}
              {book.nytBestseller && <Tag color="#fbbf24" bg="rgba(251,191,36,0.12)">NYT Bestseller</Tag>}
            </div>
            {book.awards.length > 0 && (
              <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginBottom: "10px" }}>
                {book.awards.map(a => <Tag key={a} color="#fcd34d" bg="rgba(251,191,36,0.08)">🏆 {a}</Tag>)}
              </div>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <StarRating rating={book.hardcoverRating} />
              <span style={{ color: "#475569", fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>{book.hardcoverReviews.toLocaleString()} reviews</span>
            </div>
          </div>
        </div>

        <button onClick={() => setExpanded(!expanded)} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: "10px", marginTop: "14px", padding: "0", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
          {expanded ? "▲ LESS" : "▼ MORE DETAILS"}
        </button>

        {expanded && (
          <div style={{ marginTop: "14px", paddingTop: "14px", borderTop: "1px solid rgba(148,163,184,0.1)" }}>
            <div style={{ display: "flex", gap: "5px", marginBottom: "12px" }}>
              {book.hardcoverMoods.map(m => <Tag key={m} color="#c084fc" bg="rgba(192,132,252,0.1)">{m}</Tag>)}
            </div>
            <blockquote style={{ margin: "0 0 12px", color: "#94a3b8", fontSize: "12px", fontStyle: "italic", borderLeft: "2px solid rgba(192,132,252,0.35)", paddingLeft: "12px", lineHeight: 1.7 }}>
              "{book.topReview}"
            </blockquote>
            <AvailabilityPill library={book.library} />
          </div>
        )}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  );
}

// ── BookCard ──────────────────────────────────────────────────────────────────

function BookCard({ book, votes, onVote, isVoted, onRemove }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={{
      background: "rgba(15,23,42,0.7)", border: "1px solid rgba(148,163,184,0.12)",
      borderRadius: "16px", padding: "20px", backdropFilter: "blur(12px)",
      transition: "border-color 0.2s, transform 0.2s", position: "relative", overflow: "hidden",
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(148,163,184,0.28)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(148,163,184,0.12)"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(192,132,252,0.35), transparent)" }} />

      <div style={{ display: "flex", gap: "16px" }}>
        <img src={book.cover} alt={book.title}
          style={{ width: "72px", height: "108px", objectFit: "cover", borderRadius: "6px", flexShrink: 0, background: "#1e293b" }}
          onError={e => { e.target.style.background = "#1e293b"; e.target.src = ""; }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "6px" }}>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: "17px", color: "#f1f5f9", fontWeight: 700, lineHeight: 1.2 }}>{book.title}</h3>
              <div style={{ color: "#94a3b8", fontSize: "11px", marginTop: "3px", fontFamily: "'DM Mono', monospace" }}>{book.author} · {book.year} · {book.pages}p</div>
            </div>
            <div style={{ display: "flex", gap: "5px", flexShrink: 0 }}>
              <button onClick={() => onVote(book.id)} style={{
                background: isVoted ? "rgba(192,132,252,0.2)" : "transparent",
                border: `1px solid ${isVoted ? "rgba(192,132,252,0.5)" : "rgba(148,163,184,0.2)"}`,
                borderRadius: "20px", padding: "4px 10px",
                color: isVoted ? "#c084fc" : "#64748b", fontSize: "11px", cursor: "pointer",
                fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap", transition: "all 0.2s",
              }}>♥ {votes.length}</button>
              <button onClick={() => onRemove(book.id)} title="Remove from Next Picks" style={{
                background: "transparent", border: "1px solid rgba(148,163,184,0.15)",
                borderRadius: "8px", padding: "4px 7px", color: "#334155",
                fontSize: "11px", cursor: "pointer", fontFamily: "'DM Mono', monospace",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.color = "#fda4af"; e.currentTarget.style.borderColor = "rgba(253,164,175,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "#334155"; e.currentTarget.style.borderColor = "rgba(148,163,184,0.15)"; }}
              >✕</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginTop: "8px" }}>
            {book.genres.map(g => <Tag key={g}>{g}</Tag>)}
            {book.nytBestseller && <Tag color="#fbbf24" bg="rgba(251,191,36,0.12)">NYT Bestseller</Tag>}
          </div>
          {book.awards?.length > 0 && (
            <div style={{ marginTop: "5px", display: "flex", gap: "4px", flexWrap: "wrap" }}>
              {book.awards.map(a => <Tag key={a} color="#fcd34d" bg="rgba(251,191,36,0.08)">🏆 {a}</Tag>)}
            </div>
          )}
          <div style={{ marginTop: "7px" }}>
            <StarRating rating={book.hardcoverRating} />
            <span style={{ color: "#475569", fontSize: "11px", marginLeft: "6px", fontFamily: "'DM Mono', monospace" }}>{book.hardcoverReviews.toLocaleString()} reviews</span>
          </div>
        </div>
      </div>

      <button onClick={() => setExpanded(!expanded)} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: "10px", marginTop: "10px", padding: "0", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
        {expanded ? "▲ LESS" : "▼ MORE DETAILS"}
      </button>

      {expanded && (
        <div style={{ marginTop: "12px", borderTop: "1px solid rgba(148,163,184,0.1)", paddingTop: "12px" }}>
          <div style={{ marginBottom: "9px" }}>
            <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace", marginBottom: "5px", letterSpacing: "0.08em" }}>VIBES</div>
            <div style={{ display: "flex", gap: "5px" }}>{book.hardcoverMoods.map(m => <Tag key={m} color="#c084fc" bg="rgba(192,132,252,0.1)">{m}</Tag>)}</div>
          </div>
          <div style={{ marginBottom: "9px" }}>
            <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace", marginBottom: "5px", letterSpacing: "0.08em" }}>TOP REVIEW</div>
            <blockquote style={{ margin: 0, color: "#94a3b8", fontSize: "12px", fontStyle: "italic", borderLeft: "2px solid rgba(192,132,252,0.3)", paddingLeft: "10px", lineHeight: 1.6 }}>"{book.topReview}"</blockquote>
          </div>
          <div style={{ marginBottom: "4px" }}>
            <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace", marginBottom: "6px", letterSpacing: "0.08em" }}>CLUB INTEREST</div>
            <div style={{ display: "flex", gap: "5px" }}>
              {MEMBERS.map(m => <MemberAvatar key={m.id} id={m.id} dim={!votes.includes(m.id)} />)}
            </div>
          </div>
          <AvailabilityPill library={book.library} />
        </div>
      )}
    </div>
  );
}

// ── BacklogRow ────────────────────────────────────────────────────────────────

function BacklogRow({ book, onPromote, alreadyInPicks }) {
  const [expanded, setExpanded] = useState(false);
  const suggester = getMember(book.suggestedBy);
  return (
    <div style={{
      background: "rgba(15,23,42,0.6)", border: "1px solid rgba(148,163,184,0.1)",
      borderRadius: "12px", overflow: "hidden", transition: "border-color 0.2s",
      opacity: alreadyInPicks ? 0.5 : 1,
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(148,163,184,0.22)"}
      onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(148,163,184,0.1)"}
    >
      <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 14px" }}>
        <img src={book.cover} alt={book.title}
          style={{ width: "44px", height: "66px", objectFit: "cover", borderRadius: "4px", background: "#1e293b", flexShrink: 0 }}
          onError={e => { e.target.style.background = "#1e293b"; e.target.src = ""; }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "#e2e8f0", fontWeight: 700 }}>{book.title}</span>
            <span style={{ color: "#475569", fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>{book.author}</span>
          </div>
          <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", alignItems: "center", marginTop: "5px" }}>
            {book.genres.slice(0, 2).map(g => <Tag key={g}>{g}</Tag>)}
            {book.awards.length > 0 && <Tag color="#fcd34d" bg="rgba(251,191,36,0.08)">🏆</Tag>}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>pick by</span>
            <MemberAvatar id={book.suggestedBy} size={20} />
            <span style={{ color: "#64748b", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>{suggester?.name}</span>
          </div>
          <AvailabilityPill library={book.library} compact />
          {alreadyInPicks ? (
            <span style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>✓ in next picks</span>
          ) : (
            <button onClick={() => onPromote(book)} style={{
              background: "rgba(192,132,252,0.1)", border: "1px solid rgba(192,132,252,0.3)",
              borderRadius: "7px", padding: "3px 9px",
              color: "#c084fc", fontSize: "10px", cursor: "pointer",
              fontFamily: "'DM Mono', monospace", letterSpacing: "0.04em",
              transition: "all 0.2s", whiteSpace: "nowrap",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(192,132,252,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(192,132,252,0.1)"; }}
            >+ add to picks</button>
          )}
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(148,163,184,0.07)", padding: "0 14px" }}>
        <button onClick={() => setExpanded(!expanded)} style={{ background: "none", border: "none", color: "#334155", cursor: "pointer", fontSize: "10px", padding: "7px 0", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
          {expanded ? "▲ LESS" : "▼ DETAILS"}
        </button>
      </div>

      {expanded && (
        <div style={{ padding: "0 14px 14px" }}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", margin: "10px 0 8px" }}>
            <StarRating rating={book.hardcoverRating} />
            <span style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>{book.hardcoverReviews.toLocaleString()} reviews</span>
          </div>
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "8px" }}>
            {book.hardcoverMoods.map(m => <Tag key={m} color="#c084fc" bg="rgba(192,132,252,0.08)">{m}</Tag>)}
          </div>
          <blockquote style={{ margin: 0, color: "#64748b", fontSize: "11px", fontStyle: "italic", borderLeft: "2px solid rgba(192,132,252,0.2)", paddingLeft: "10px", lineHeight: 1.6 }}>"{book.topReview}"</blockquote>
          <AvailabilityPill library={book.library} />
        </div>
      )}
    </div>
  );
}

// ── AlreadyReadCard ───────────────────────────────────────────────────────────

function AlreadyReadCard({ book }) {
  const [expanded, setExpanded] = useState(false);
  const stars = Math.round(book.clubRating);
  return (
    <div style={{
      background: "rgba(15,23,42,0.6)", border: "1px solid rgba(148,163,184,0.1)",
      borderRadius: "16px", padding: "18px", backdropFilter: "blur(12px)",
      transition: "border-color 0.2s, transform 0.2s", position: "relative", overflow: "hidden",
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(103,232,249,0.22)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(148,163,184,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(103,232,249,0.3), transparent)" }} />
      <div style={{ display: "flex", gap: "14px" }}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <img src={book.cover} alt={book.title}
            style={{ width: "64px", height: "96px", objectFit: "cover", borderRadius: "5px", background: "#1e293b", opacity: 0.85 }}
            onError={e => { e.target.style.background = "#1e293b"; e.target.src = ""; }} />
          <div style={{ position: "absolute", bottom: "-6px", right: "-6px", background: "#0f172a", border: "1px solid rgba(103,232,249,0.3)", borderRadius: "6px", padding: "2px 5px", color: "#67e8f9", fontSize: "9px", fontFamily: "'DM Mono', monospace", fontWeight: 700 }}>✓ read</div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h3 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: "16px", color: "#e2e8f0", fontWeight: 700, lineHeight: 1.2 }}>{book.title}</h3>
              <div style={{ color: "#64748b", fontSize: "11px", marginTop: "2px", fontFamily: "'DM Mono', monospace" }}>{book.author} · {book.year}</div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ color: "#475569", fontSize: "9px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", marginBottom: "2px" }}>CLUB RATING</div>
              <div style={{ color: "#fbbf24", fontSize: "13px", letterSpacing: "1px" }}>{"★".repeat(stars)}{"☆".repeat(5 - stars)}</div>
              <div style={{ color: "#64748b", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>{book.clubRating.toFixed(1)}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginTop: "7px", alignItems: "center" }}>
            <Tag color="#67e8f9" bg="rgba(103,232,249,0.08)">📅 {book.readDate}</Tag>
            {book.awards.slice(0, 1).map(a => <Tag key={a} color="#fcd34d" bg="rgba(251,191,36,0.08)">🏆 {a}</Tag>)}
            {book.nytBestseller && <Tag color="#fbbf24" bg="rgba(251,191,36,0.08)">NYT</Tag>}
          </div>
        </div>
      </div>
      <button onClick={() => setExpanded(!expanded)} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: "10px", marginTop: "10px", padding: "0", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
        {expanded ? "▲ LESS" : "▼ MORE DETAILS"}
      </button>
      {expanded && (
        <div style={{ marginTop: "10px", borderTop: "1px solid rgba(148,163,184,0.08)", paddingTop: "10px" }}>
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "9px" }}>
            {book.genres.map(g => <Tag key={g}>{g}</Tag>)}
          </div>
          <blockquote style={{ margin: "0 0 10px", color: "#64748b", fontSize: "12px", fontStyle: "italic", borderLeft: "2px solid rgba(103,232,249,0.2)", paddingLeft: "10px", lineHeight: 1.6 }}>"{book.topReview}"</blockquote>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>HARDCOVER:</span>
            <StarRating rating={book.hardcoverRating} />
            <span style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>{book.hardcoverReviews.toLocaleString()} reviews</span>
          </div>
          <AvailabilityPill library={book.library} />
        </div>
      )}
    </div>
  );
}

// ── Toast ─────────────────────────────────────────────────────────────────────

function Toast({ message, onDone }) {
  const [visible, setVisible] = useState(true);
  useState(() => { const t = setTimeout(() => { setVisible(false); setTimeout(onDone, 300); }, 2200); return () => clearTimeout(t); });
  return (
    <div style={{
      position: "fixed", bottom: "28px", left: "50%", transform: `translateX(-50%) translateY(${visible ? "0" : "20px"})`,
      background: "rgba(192,132,252,0.15)", backdropFilter: "blur(16px)",
      border: "1px solid rgba(192,132,252,0.35)", borderRadius: "12px",
      padding: "10px 18px", color: "#e2e8f0", fontSize: "12px",
      fontFamily: "'DM Mono', monospace", zIndex: 999,
      opacity: visible ? 1 : 0, transition: "opacity 0.3s, transform 0.3s",
      boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    }}>
      {message}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────

export default function App() {
  // ── Auth state — seeded from localStorage ──
  const [authStage, setAuthStage] = useState(() => {
    try {
      const authed  = localStorage.getItem(LS_AUTH_KEY);
      const memberId = parseInt(localStorage.getItem(LS_MEMBER_KEY), 10);
      if (authed === "1" && MEMBERS.find(m => m.id === memberId)) return "app";
      if (authed === "1") return "pick";
      return "password";
    } catch { return "password"; }
  });

  const [myId, setMyId] = useState(() => {
    try { return parseInt(localStorage.getItem(LS_MEMBER_KEY), 10) || null; }
    catch { return null; }
  });

  const handlePasswordSuccess = () => {
    try { localStorage.setItem(LS_AUTH_KEY, "1"); } catch {}
    setAuthStage("pick");
  };

  const handleMemberPick = (id) => {
    try { localStorage.setItem(LS_MEMBER_KEY, String(id)); } catch {}
    setMyId(id);
    setAuthStage("app");
  };

  // ── Gate rendering on auth stage ──
  if (authStage === "password") return <PasswordScreen onSuccess={handlePasswordSuccess} />;
  if (authStage === "pick")     return <MemberPicker onPick={handleMemberPick} />;

  // ── App state ──
  const [tab, setTab] = useState("picks");
  const [picks, setPicks] = useState(INIT_PICKS);
  const [backlog] = useState(INIT_BACKLOG);
  const [userVotes, setUserVotes] = useState([2]);
  const [votes, setVotes] = useState(INIT_VOTES);
  const [search, setSearch] = useState("");
  const [backlogSort, setBacklogSort] = useState("default");
  const [toast, setToast] = useState(null);

  const pickIds = new Set(picks.map(b => b.id));

  const toggleVote = (bookId) => {
    setUserVotes(prev => prev.includes(bookId) ? prev.filter(id => id !== bookId) : [...prev, bookId]);
    setVotes(prev => ({
      ...prev,
      [bookId]: (prev[bookId] || []).includes(myId)
        ? prev[bookId].filter(id => id !== myId)
        : [...(prev[bookId] || []), myId],
    }));
  };

  const promoteToNextPicks = (book) => {
    if (pickIds.has(book.id)) return;
    setPicks(prev => [...prev, { ...book }]);
    setVotes(prev => ({ ...prev, [book.id]: prev[book.id] || [] }));
    setToast(`"${book.title}" added to Next Picks ✓`);
  };

  const removeFromPicks = (bookId) => {
    setPicks(prev => prev.filter(b => b.id !== bookId));
  };

  const sortedBacklog = useMemo(() => {
    const list = [...backlog];
    if (backlogSort === "available") return list.sort((a, b) => b.library.availableNow - a.library.availableNow);
    if (backlogSort === "waiting")   return list.sort((a, b) => a.library.holdsInQueue - b.library.holdsInQueue);
    return list;
  }, [backlog, backlogSort]);

  const q = search.toLowerCase();
  const filteredPicks   = picks.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));
  const filteredBacklog = sortedBacklog.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));
  const filteredRead    = ALREADY_READ.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));

  const TABS = [["picks","📚 Next Picks"],["backlog","🗂 Backlog"],["read","✓ Already Read"],["schedule","📅 Schedule"]];
  const me = getMember(myId);

  return (
    <div style={{ minHeight: "100vh", background: "#080f1e", backgroundImage: "radial-gradient(ellipse at 20% 10%, rgba(88,28,135,0.22) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(14,116,144,0.13) 0%, transparent 50%)", fontFamily: "'DM Mono', monospace", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(148,163,184,0.1)", padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", backdropFilter: "blur(20px)", background: "rgba(8,15,30,0.88)", position: "sticky", top: 0, zIndex: 100 }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: "21px", fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>chapter &amp; hold</h1>
          <div style={{ color: "#475569", fontSize: "10px", letterSpacing: "0.15em", marginTop: "1px" }}>MULTNOMAH COUNTY · PORTLAND BOOK CLUB</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* Signed-in indicator + switch link */}
          {me && (
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: me.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 700, color: "#0f172a", fontFamily: "'DM Mono', monospace", border: "2px solid rgba(255,255,255,0.1)" }}>{me.avatar}</div>
              <span style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>{me.name}</span>
              <button
                onClick={() => {
                  try { localStorage.removeItem(LS_MEMBER_KEY); localStorage.removeItem(LS_AUTH_KEY); } catch {}
                  setAuthStage("password");
                }}
                style={{ background: "none", border: "none", color: "#334155", fontSize: "10px", cursor: "pointer", fontFamily: "'DM Mono', monospace", padding: "0 0 0 4px", letterSpacing: "0.04em" }}
                title="Sign out"
              >· sign out</button>
            </div>
          )}
          <div style={{ display: "flex" }}>
            {MEMBERS.map((m, i) => (
              <div key={m.id} style={{ width: "26px", height: "26px", borderRadius: "50%", background: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 700, color: "#0f172a", border: "2px solid #080f1e", marginLeft: i > 0 ? "-6px" : "0", fontFamily: "'DM Mono', monospace", opacity: m.id === myId ? 1 : 0.5 }}>{m.avatar}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid rgba(148,163,184,0.1)", padding: "0 24px", background: "rgba(8,15,30,0.6)", overflowX: "auto" }}>
        {TABS.map(([key, label]) => (
          <button key={key} onClick={() => { setTab(key); setSearch(""); }} style={{
            background: "none", border: "none", borderBottom: `2px solid ${tab === key ? "#c084fc" : "transparent"}`,
            color: tab === key ? "#c084fc" : "#475569", padding: "13px 15px 11px",
            cursor: "pointer", fontSize: "11px", fontFamily: "'DM Mono', monospace",
            letterSpacing: "0.05em", transition: "color 0.2s", whiteSpace: "nowrap",
          }}>{label}</button>
        ))}
      </div>

      <div style={{ maxWidth: "920px", margin: "0 auto", padding: "22px 18px" }}>

        {/* Search */}
        {tab !== "schedule" && (
          <div style={{ marginBottom: "18px", position: "relative" }}>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder={tab === "read" ? "Search books you've read..." : tab === "backlog" ? "Search the backlog..." : "Search books, authors..."}
              style={{ width: "100%", boxSizing: "border-box", background: "rgba(15,23,42,0.8)", border: "1px solid rgba(148,163,184,0.14)", borderRadius: "10px", padding: "11px 14px 11px 38px", color: "#e2e8f0", fontSize: "13px", fontFamily: "'DM Mono', monospace", outline: "none", transition: "border-color 0.2s" }}
              onFocus={e => e.target.style.borderColor = "rgba(192,132,252,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(148,163,184,0.14)"} />
            <span style={{ position: "absolute", left: "13px", top: "50%", transform: "translateY(-50%)", color: "#475569", fontSize: "13px" }}>🔍</span>
          </div>
        )}

        {/* ── NEXT PICKS ── */}
        {tab === "picks" && (
          <>
            <CurrentlyReadingHero book={CURRENT_READING} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 272px", gap: "18px", alignItems: "start" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "13px" }}>
                <div style={{ color: "#475569", fontSize: "10px", letterSpacing: "0.12em" }}>{filteredPicks.length} CANDIDATES · VOTE WITH ♥ · ✕ TO REMOVE</div>
                {filteredPicks.map(book => (
                  <BookCard key={book.id} book={book} votes={votes[book.id] || []} onVote={toggleVote} isVoted={userVotes.includes(book.id)} onRemove={removeFromPicks} />
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", position: "sticky", top: "80px" }}>
                <MembersPanel activeMemberId={myId} />
                <Panel title="Vote Tally">
                  {[...picks].sort((a, b) => (votes[b.id]?.length || 0) - (votes[a.id]?.length || 0)).map(book => (
                    <div key={book.id} style={{ marginBottom: "9px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                        <span style={{ color: "#94a3b8", fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>{book.title.length > 18 ? book.title.slice(0, 18) + "…" : book.title}</span>
                        <span style={{ color: "#c084fc", fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>{votes[book.id]?.length || 0}/{MEMBERS.length}</span>
                      </div>
                      <div style={{ height: "3px", background: "rgba(148,163,184,0.1)", borderRadius: "2px", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${((votes[book.id]?.length || 0) / MEMBERS.length) * 100}%`, background: "linear-gradient(90deg, #c084fc, #67e8f9)", borderRadius: "2px", transition: "width 0.3s ease" }} />
                      </div>
                    </div>
                  ))}
                </Panel>
              </div>
            </div>
          </>
        )}

        {/* ── BACKLOG ── */}
        {tab === "backlog" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 272px", gap: "18px", alignItems: "start" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
                <span style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em" }}>SORT:</span>
                {[["default","Default"],["available","Available Now ↓"],["waiting","Shortest Wait ↓"]].map(([val, label]) => (
                  <button key={val} onClick={() => setBacklogSort(val)} style={{
                    background: backlogSort === val ? "rgba(192,132,252,0.15)" : "transparent",
                    border: `1px solid ${backlogSort === val ? "rgba(192,132,252,0.4)" : "rgba(148,163,184,0.15)"}`,
                    color: backlogSort === val ? "#c084fc" : "#475569",
                    borderRadius: "6px", padding: "3px 9px", fontSize: "10px",
                    cursor: "pointer", fontFamily: "'DM Mono', monospace", transition: "all 0.2s",
                  }}>{label}</button>
                ))}
              </div>
              <div style={{ color: "#475569", fontSize: "10px", letterSpacing: "0.1em", marginBottom: "10px" }}>{filteredBacklog.length} BOOKS IN BACKLOG</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {filteredBacklog.map(book => (
                  <BacklogRow key={book.id} book={book} onPromote={promoteToNextPicks} alreadyInPicks={pickIds.has(book.id)} />
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", position: "sticky", top: "80px" }}>
              <MembersPanel activeMemberId={myId} />
              <Panel title="Library Snapshot">
                {[...backlog].sort((a, b) => b.library.availableNow - a.library.availableNow).map(book => (
                  <div key={book.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: "1px solid rgba(148,163,184,0.06)" }}>
                    <span style={{ color: "#94a3b8", fontSize: "11px", fontFamily: "'DM Mono', monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "140px" }}>{book.title}</span>
                    <span style={{ fontSize: "10px", fontFamily: "'DM Mono', monospace", color: book.library.availableNow > 0 ? "#86efac" : "#fda4af", flexShrink: 0 }}>
                      {book.library.availableNow > 0 ? `✓ ${book.library.availableNow} avail` : `⏳ ${book.library.holdsInQueue} holds`}
                    </span>
                  </div>
                ))}
              </Panel>
              <div style={{ background: "rgba(192,132,252,0.06)", border: "1px solid rgba(192,132,252,0.15)", borderRadius: "12px", padding: "14px", fontSize: "11px", color: "#64748b", fontFamily: "'DM Mono', monospace", lineHeight: 1.6 }}>
                💡 Use <span style={{ color: "#c084fc" }}>+ add to picks</span> on any book to move it to the Next Picks voting list.
              </div>
            </div>
          </div>
        )}

        {/* ── ALREADY READ ── */}
        {tab === "read" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 272px", gap: "18px", alignItems: "start" }}>
            <div>
              <div style={{ color: "#475569", fontSize: "10px", letterSpacing: "0.1em", marginBottom: "13px" }}>{filteredRead.length} BOOKS READ · MOST RECENT FIRST</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {filteredRead.map(book => <AlreadyReadCard key={book.id} book={book} />)}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", position: "sticky", top: "80px" }}>
              <MembersPanel activeMemberId={myId} />
              <Panel title="Club Stats">
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {[
                    ["Books read", `${ALREADY_READ.length}`, "#e2e8f0"],
                    ["Avg club rating", `★ ${(ALREADY_READ.reduce((s,b)=>s+b.clubRating,0)/ALREADY_READ.length).toFixed(1)}`, "#fbbf24"],
                    ["Award winners", `${ALREADY_READ.filter(b=>b.awards.length>0).length} 🏆`, "#fcd34d"],
                    ["Pages devoured", ALREADY_READ.reduce((s,b)=>s+b.pages,0).toLocaleString(), "#c084fc"],
                  ].map(([label, val, color]) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ color: "#64748b", fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>{label}</span>
                      <span style={{ color, fontSize: "11px", fontFamily: "'DM Mono', monospace" }}>{val}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        )}

        {/* ── SCHEDULE ── */}
        {tab === "schedule" && (
          <div style={{ maxWidth: "460px" }}>
            <Panel title="Upcoming Meetings" action={
              <button style={{ background: "rgba(192,132,252,0.15)", border: "1px solid rgba(192,132,252,0.3)", color: "#c084fc", borderRadius: "8px", padding: "3px 9px", fontSize: "10px", cursor: "pointer", fontFamily: "'DM Mono', monospace" }}>+ ADD</button>
            }>
              {MEETINGS.map((m, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "9px 0", borderBottom: i < MEETINGS.length - 1 ? "1px solid rgba(148,163,184,0.07)" : "none" }}>
                  <div style={{ background: "rgba(192,132,252,0.1)", border: "1px solid rgba(192,132,252,0.2)", borderRadius: "7px", padding: "5px 8px", textAlign: "center", minWidth: "44px" }}>
                    <div style={{ color: "#c084fc", fontSize: "10px", fontFamily: "'DM Mono', monospace", fontWeight: 700 }}>{m.date.split(" ")[0]}</div>
                    <div style={{ color: "#94a3b8", fontSize: "15px", fontFamily: "'Playfair Display', serif", fontWeight: 700, lineHeight: 1 }}>{m.date.split(" ")[1]}</div>
                  </div>
                  <div>
                    <div style={{ color: "#e2e8f0", fontSize: "12px", fontFamily: "'Playfair Display', serif" }}>{m.time}</div>
                    <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace", marginTop: "2px" }}>📍 {m.location}</div>
                    <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'DM Mono', monospace" }}>📖 {m.book}</div>
                  </div>
                </div>
              ))}
            </Panel>
          </div>
        )}
      </div>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
