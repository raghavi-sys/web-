import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Home, User, MessageCircle, X, Search, Heart, Bookmark,
  MapPin, UtensilsCrossed, BookOpen, ArrowLeft, Send, Plus,
  Clock, Star, Compass, ChefHat, Library, Stamp, Coffee
} from "lucide-react";

/* ============================================================
   INKWELL — a blogging platform with three distinct worlds
   Food (chalkboard bistro) / Travel (passport & postcard)
   Books (old library catalog)
   ============================================================ */

const THEMES = {
  food: {
    key: "food",
    label: "Food",
    tagline: "Recipes, kitchens, and the smell of garlic at 6pm",
    icon: ChefHat,
    fontDisplay: "'Kalam', cursive",
    fontBody: "'Nunito', sans-serif",
    colors: {
      bg: "#FBF3E7",
      surface: "#FFFDF8",
      ink: "#2B2118",
      accent: "#C1502E",
      accent2: "#F2C14E",
      line: "#D8C5A8",
      faint: "#E8DAC2",
    },
  },
  travel: {
    key: "travel",
    label: "Travel",
    tagline: "Borders, baggage, and the next departure board",
    icon: Compass,
    fontDisplay: "'Oswald', sans-serif",
    fontBody: "'Karla', sans-serif",
    colors: {
      bg: "#EDE3D0",
      surface: "#F7F1E3",
      ink: "#1A1A1A",
      accent: "#E0793C",
      accent2: "#1B4B43",
      line: "#C7B89A",
      faint: "#E0D3B6",
    },
  },
  books: {
    key: "books",
    label: "Books",
    tagline: "Margins, spines, and sentences worth keeping",
    icon: Library,
    fontDisplay: "'Playfair Display', serif",
    fontBody: "'Source Serif 4', serif",
    colors: {
      bg: "#F1E8D8",
      surface: "#FBF6EB",
      ink: "#231815",
      accent: "#8B2E2E",
      accent2: "#B8943C",
      line: "#D2C2A0",
      faint: "#E5D8BD",
    },
  },
};

/* ---------------- seed content ---------------- */

const POSTS = [
  {
    id: "f1",
    theme: "food",
    title: "Burnt butter, no apologies",
    excerpt: "The 90 seconds between fragrant and ruined, and why I stopped fearing the second one.",
    body: [
      "There is a window — maybe ninety seconds — where butter goes from foaming to fragrant to something a shade past caramel. Most recipes tell you to pull it right at the edge of that window. I've started letting it run a little long.",
      "Burnt butter sounds like a mistake you're confessing to. It isn't. It's butter that's been pushed until the milk solids brown and the smell turns from 'breakfast' to 'bakery.' Nutty, almost like hazelnuts. A little smoke is fine. A lot of smoke means you waited too long and now the kitchen smells like regret.",
      "I use it over almost anything that needs a fast finishing fat — seared scallops, roasted cauliflower, a fried egg at 11pm. Salt it after, never before. The salt doesn't need the extra ninety seconds.",
    ],
    author: "Priya Nair",
    date: "Jun 12",
    readTime: "4 min",
    tags: ["technique", "fat", "late-night cooking"],
    likes: 142,
    comments: [
      { id: "c1", author: "Marco T.", text: "Tried this on Sunday eggs. The whole flat smelled incredible.", date: "2d ago" },
      { id: "c2", author: "Asha R.", text: "Does this work with ghee or does it just... stay ghee?", date: "1d ago" },
    ],
  },
  {
    id: "f2",
    theme: "food",
    title: "The soup that fixes nothing, and that's fine",
    excerpt: "On making something slow on a bad day, without expecting it to solve the bad day.",
    body: [
      "I used to cook when I was upset because I thought it would fix the upset. It doesn't, really. The onions still need fifteen minutes on low heat regardless of how your week is going, and the stock still needs to reduce at its own pace.",
      "What it does instead is give the bad feeling somewhere to stand while you wait. You're not solving anything by deglazing a pan. You're just occupying the same twenty minutes with something that has a clear, achievable outcome: brown bits, lifted.",
      "This soup — caramelized onion, a knob of ginger, way too much black pepper — isn't a cure. It's a place to put your hands while the rest of you catches up.",
    ],
    author: "Priya Nair",
    date: "Jun 8",
    readTime: "3 min",
    tags: ["soup", "slow cooking", "comfort"],
    likes: 98,
    comments: [
      { id: "c3", author: "Dev K.", text: "Needed this exact framing today, thank you.", date: "5h ago" },
    ],
  },
  {
    id: "f3",
    theme: "food",
    title: "Why your rice is sticking (it's the pot, not you)",
    excerpt: "A short rant about thin-bottomed pans and the lies they tell new cooks.",
    body: [
      "Every few months someone tells me their rice always burns at the bottom no matter what they do, and every time it turns out they're using a pan with a base about as thick as a coin.",
      "Heat doesn't spread evenly through thin metal. It pools right above the flame, scorches a ring, and leaves the rest of the pot lukewarm. You can follow a recipe exactly and still get a burnt patch because the hardware was never going to cooperate.",
      "Buy the heaviest-bottomed pot you can afford. It is the least glamorous kitchen upgrade and the one that will quietly fix more of your cooking than any new technique.",
    ],
    author: "Femi O.",
    date: "Jun 2",
    readTime: "3 min",
    tags: ["equipment", "rice", "myths"],
    likes: 211,
    comments: [],
  },
  {
    id: "t1",
    theme: "travel",
    title: "The 4am bus out of Hampi",
    excerpt: "Notes from a border crossing that wasn't a border, just a state line and a sleepy guard.",
    body: [
      "Nobody warns you that the most disorienting part of overnight buses isn't the road, it's the arriving. You step off into a town that hasn't woken up yet, your body still vibrating from eight hours of bad suspension, and you have to decide, immediately, where you're sleeping next.",
      "Hampi at 4am is boulders and silence. The driver pointed vaguely toward 'guesthouses' and pulled away before I could ask which direction. I sat on my backpack until the sky changed color, which felt less like patience and more like surrender.",
      "By 6am a chai stall opened. The owner didn't ask why I was sitting outside his shop in the dark. He just put a glass in front of me. That's most of what travel actually is — small, unasked-for mercies from strangers who will never know they mattered.",
    ],
    author: "Wren Castillo",
    date: "Jun 15",
    readTime: "5 min",
    tags: ["india", "overnight travel", "solo"],
    likes: 176,
    comments: [
      { id: "c4", author: "Liam P.", text: "The chai stall detail got me. This is exactly how those mornings feel.", date: "1d ago" },
    ],
  },
  {
    id: "t2",
    theme: "travel",
    title: "A packing list that survived four years",
    excerpt: "What stayed in the bag through Lisbon, Tbilisi, and a very bad ferry in the Philippines.",
    body: [
      "Most packing lists are written right after a trip, full of confidence and recency bias. This one is written after enough trips that the bag has basically stopped changing.",
      "Two t-shirts, not three. One pair of trousers that can pass as 'fine' at a border checkpoint and at a bar. A headlamp, which sounds excessive until a power cut finds you on a fourth-floor walk-up with no working lift.",
      "The thing I added most recently: a paper map of wherever I'm going, even with a phone that works. Phones die at the exact moment you need directions most — usually somewhere with no signal and a bus leaving in four minutes.",
    ],
    author: "Wren Castillo",
    date: "Jun 9",
    readTime: "4 min",
    tags: ["packing", "gear", "long-term travel"],
    likes: 203,
    comments: [],
  },
  {
    id: "t3",
    theme: "travel",
    title: "The stamp that almost didn't happen",
    excerpt: "A land border, a closed office, and the kind of waiting that travel guides never mention.",
    body: [
      "The crossing was supposed to take twenty minutes. The office that issues the exit stamp was, according to a handwritten sign, closed 'for lunch,' a lunch that appeared to have started three hours earlier and showed no sign of ending.",
      "A line of us stood in the heat comparing notes in fragments of shared language. Someone had bread. Someone else had a deck of cards missing the seven of clubs. We played anyway.",
      "The officer came back at 3pm, stamped everything without apology, and waved us through like nothing had happened. It hadn't, really — except now I have a passport page that reminds me of a card game with strangers whose names I never learned.",
    ],
    author: "Idris Banda",
    date: "Jun 1",
    readTime: "4 min",
    tags: ["borders", "waiting", "passport"],
    likes: 154,
    comments: [],
  },
  {
    id: "b1",
    theme: "books",
    title: "Rereading the book that embarrassed you at 19",
    excerpt: "On going back to the novel you loved too loudly, too publicly, too early.",
    body: [
      "There's a particular kind of cringe reserved for the books we loved at nineteen — the ones we quoted in bios, underlined aggressively, recommended to people who hadn't asked. Years later we keep them on the shelf but rarely open them, half-convinced the book will embarrass us the way our old selves do.",
      "I reread one of mine recently, braced for it. What I found instead was a competent, occasionally clumsy novel that had simply done its job at the time: it had handed a confused nineteen-year-old a feeling she didn't have language for yet.",
      "The book hadn't gotten worse. I had just stopped needing it the same way. That's not embarrassing. That's just what books are for — load-bearing for a while, then quietly retired to the shelf, having done the work.",
    ],
    author: "Helene Marsh",
    date: "Jun 14",
    readTime: "5 min",
    tags: ["rereading", "memoir", "coming of age"],
    likes: 188,
    comments: [
      { id: "c5", author: "Tobi A.", text: "This made me forgive my 19 year old self a little.", date: "3h ago" },
      { id: "c6", author: "Greta S.", text: "Going to go find mine on the shelf right now.", date: "1d ago" },
    ],
  },
  {
    id: "b2",
    theme: "books",
    title: "The case for writing in the margins",
    excerpt: "A defense of the underlined, dog-eared, slightly ruined copy over the pristine one.",
    body: [
      "Some people keep books like they keep good china — untouched, spine uncracked, waiting for an occasion that never comes. I have never understood this. A book that's never been written in has never really been read; it's been looked at.",
      "My favorite copies are wrecked. Coffee rings on the cover, a grocery receipt used as a bookmark on page 140, three different pens because I kept losing the first two. The margins have arguments with the author, dates, the occasional 'no.'",
      "When I reread an old margin note years later, I'm not just rereading the book. I'm rereading who I was when I first met it. A clean copy can't give you that. It can only give you the text, which is the smaller half of what a book actually is.",
    ],
    author: "Helene Marsh",
    date: "Jun 5",
    readTime: "4 min",
    tags: ["annotation", "reading habits"],
    likes: 167,
    comments: [],
  },
  {
    id: "b3",
    theme: "books",
    title: "A librarian's case against the 'good' book",
    excerpt: "Why 'is it good' might be the least useful question you can ask about a book.",
    body: [
      "People ask me to recommend a 'good' book the way they'd ask for a good umbrella — as though goodness were a fixed, transferable property. It rarely is. The right question is closer to: what do you need this book to do for you right now?",
      "Sometimes you need a book to comfort you. Sometimes you need one to make you furious enough to underline things and argue with the author in the margins. Sometimes you just need three hundred competent pages that ask nothing of you after a long week.",
      "None of these are lesser uses of a book. A novel that gets you through a hospital waiting room is not doing less important work than one that wins prizes. Ask what you need, not what's good, and the right book gets much easier to find.",
    ],
    author: "Oren Whitfield",
    date: "May 29",
    readTime: "4 min",
    tags: ["recommendations", "libraries"],
    likes: 142,
    comments: [],
  },
];

const PROFILE = {
  name: "Sana Iyer",
  handle: "@sana.writes",
  bio: "I write in three different fonts depending on my mood. Currently obsessed with burnt butter and overnight buses.",
  joined: "Member since March 2024",
  followers: 1240,
  following: 86,
  savedThemePref: "food",
};

/* ---------------- google fonts loader ---------------- */

function useGoogleFonts() {
  useEffect(() => {
    const id = "inkwell-fonts";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Nunito:wght@400;600;800&family=Oswald:wght@400;500;700&family=Karla:wght@400;500;700&family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,500&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&family=Caveat:wght@600;700&display=swap";
    document.head.appendChild(link);
  }, []);
}

/* ---------------- small shared bits ---------------- */

function ThemeIcon({ theme, size = 18, ...props }) {
  const Icon = THEMES[theme].icon;
  return <Icon size={size} {...props} />;
}

function Avatar({ name, size = 36, theme }) {
  const c = THEMES[theme].colors;
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: c.accent,
        color: c.surface,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: THEMES[theme].fontDisplay,
        fontSize: size * 0.4,
        fontWeight: 700,
        flexShrink: 0,
        border: `2px solid ${c.ink}`,
      }}
    >
      {initials}
    </div>
  );
}

/* ============================================================
   POST CARDS — one distinct shape per theme
   ============================================================ */

function FoodCard({ post, onOpen }) {
  const c = THEMES.food.colors;
  return (
    <div
      onClick={() => onOpen(post.id)}
      style={{
        background: c.surface,
        border: `2px dashed ${c.line}`,
        borderRadius: 4,
        padding: "18px 20px 20px",
        cursor: "pointer",
        position: "relative",
        transform: "rotate(-0.4deg)",
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        boxShadow: "3px 4px 0 rgba(43,33,24,0.08)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "rotate(0deg) translateY(-2px)";
        e.currentTarget.style.boxShadow = "4px 6px 0 rgba(43,33,24,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "rotate(-0.4deg)";
        e.currentTarget.style.boxShadow = "3px 4px 0 rgba(43,33,24,0.08)";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -10,
          left: 18,
          background: c.accent2,
          color: c.ink,
          fontFamily: THEMES.food.fontDisplay,
          fontSize: 13,
          padding: "2px 10px",
          borderRadius: 3,
          border: `1px solid ${c.ink}`,
          transform: "rotate(-2deg)",
        }}
      >
        {post.tags[0]}
      </div>
      <h3
        style={{
          fontFamily: THEMES.food.fontDisplay,
          fontSize: 26,
          color: c.ink,
          margin: "14px 0 8px",
          lineHeight: 1.15,
        }}
      >
        {post.title}
      </h3>
      <p style={{ fontFamily: THEMES.food.fontBody, fontSize: 14.5, color: c.ink, opacity: 0.78, margin: "0 0 14px", lineHeight: 1.5 }}>
        {post.excerpt}
      </p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: THEMES.food.fontBody, fontSize: 12.5, color: c.ink, opacity: 0.65 }}>
        <span>{post.author} · {post.readTime}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Heart size={13} /> {post.likes}
        </span>
      </div>
    </div>
  );
}

function TravelCard({ post, onOpen }) {
  const c = THEMES.travel.colors;
  return (
    <div
      onClick={() => onOpen(post.id)}
      style={{
        background: c.surface,
        border: `1px solid ${c.line}`,
        borderRadius: 2,
        padding: 0,
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 1px 0 rgba(0,0,0,0.06)",
        transition: "box-shadow 0.15s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.12)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 1px 0 rgba(0,0,0,0.06)")}
    >
      <div
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          width: 46,
          height: 46,
          borderRadius: "50%",
          border: `2px solid ${c.accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "rotate(-12deg)",
          opacity: 0.85,
        }}
      >
        <Stamp size={20} color={c.accent} />
      </div>
      <div style={{ padding: "16px 18px", borderBottom: `1px dashed ${c.line}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: THEMES.travel.fontBody, fontSize: 11.5, letterSpacing: "0.08em", color: c.accent2, textTransform: "uppercase", marginBottom: 8 }}>
          <MapPin size={12} /> {post.tags[0]}
        </div>
        <h3 style={{ fontFamily: THEMES.travel.fontDisplay, fontSize: 23, color: c.ink, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.01em", lineHeight: 1.2, paddingRight: 40 }}>
          {post.title}
        </h3>
        <p style={{ fontFamily: THEMES.travel.fontBody, fontSize: 14, color: c.ink, opacity: 0.75, margin: 0, lineHeight: 1.55 }}>
          {post.excerpt}
        </p>
      </div>
      <div style={{ padding: "10px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: THEMES.travel.fontBody, fontSize: 12, color: c.ink, opacity: 0.6 }}>
        <span>{post.author} · {post.date}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Heart size={12} /> {post.likes}
        </span>
      </div>
    </div>
  );
}

function BooksCard({ post, onOpen }) {
  const c = THEMES.books.colors;
  return (
    <div
      onClick={() => onOpen(post.id)}
      style={{
        background: c.surface,
        border: `1px solid ${c.line}`,
        borderRadius: 1,
        padding: "20px 22px",
        cursor: "pointer",
        position: "relative",
        transition: "border-color 0.15s ease, transform 0.15s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = c.accent2;
        e.currentTarget.style.transform = "translateX(2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = c.line;
        e.currentTarget.style.transform = "translateX(0)";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 18,
          right: 18,
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: THEMES.books.colors.bg,
          border: `1px solid ${c.line}`,
        }}
      />
      <div style={{ fontFamily: THEMES.books.fontBody, fontSize: 11, letterSpacing: "0.1em", color: c.accent, textTransform: "uppercase", marginBottom: 10 }}>
        {post.tags[0]}
      </div>
      <h3 style={{ fontFamily: THEMES.books.fontDisplay, fontStyle: "italic", fontWeight: 700, fontSize: 25, color: c.ink, margin: "0 0 10px", lineHeight: 1.25, paddingRight: 24 }}>
        {post.title}
      </h3>
      <p style={{ fontFamily: THEMES.books.fontBody, fontSize: 14.5, color: c.ink, opacity: 0.75, margin: "0 0 16px", lineHeight: 1.6 }}>
        {post.excerpt}
      </p>
      <div style={{ borderTop: `1px solid ${c.line}`, paddingTop: 10, display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: THEMES.books.fontBody, fontSize: 12.5, color: c.ink, opacity: 0.6 }}>
        <span>{post.author} · {post.readTime} read</span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Bookmark size={12} /> {post.likes}
        </span>
      </div>
    </div>
  );
}

function PostCard({ post, onOpen }) {
  if (post.theme === "food") return <FoodCard post={post} onOpen={onOpen} />;
  if (post.theme === "travel") return <TravelCard post={post} onOpen={onOpen} />;
  return <BooksCard post={post} onOpen={onOpen} />;
}

/* ============================================================
   NAV
   ============================================================ */

function NavBar({ activeTheme, view, setView, setComposeOpen }) {
  const c = THEMES[activeTheme].colors;
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "profile", label: "Profile", icon: User },
  ];
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: c.bg,
        borderBottom: `2px solid ${c.ink}`,
        padding: "14px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily: THEMES[activeTheme].fontBody,
      }}
    >
      <div
        onClick={() => setView({ name: "home" })}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          cursor: "pointer",
          fontFamily: THEMES[activeTheme].fontDisplay,
          fontSize: 24,
          color: c.ink,
          letterSpacing: activeTheme === "travel" ? "0.04em" : "0",
        }}
      >
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: c.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Coffee size={16} color={c.surface} />
        </div>
        Inkwell
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = view.name === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView({ name: item.id })}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: active ? c.ink : "transparent",
                color: active ? c.bg : c.ink,
                border: `1.5px solid ${c.ink}`,
                borderRadius: 20,
                padding: "7px 14px",
                fontFamily: THEMES[activeTheme].fontBody,
                fontSize: 13.5,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Icon size={14} /> {item.label}
            </button>
          );
        })}
        <button
          onClick={() => setComposeOpen(true)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: c.accent,
            color: "#fff",
            border: `1.5px solid ${c.ink}`,
            borderRadius: 20,
            padding: "7px 14px",
            fontFamily: THEMES[activeTheme].fontBody,
            fontSize: 13.5,
            fontWeight: 700,
            cursor: "pointer",
            marginLeft: 4,
          }}
        >
          <Plus size={14} /> Write
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   HOMEPAGE
   ============================================================ */

function ThemePicker({ activeTheme, setActiveTheme }) {
  return (
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 36 }}>
      {Object.values(THEMES).map((t) => {
        const isActive = t.key === activeTheme;
        const Icon = t.icon;
        return (
          <button
            key={t.key}
            onClick={() => setActiveTheme(t.key)}
            style={{
              flex: "1 1 220px",
              minWidth: 220,
              textAlign: "left",
              background: isActive ? t.colors.ink : t.colors.surface,
              color: isActive ? t.colors.bg : t.colors.ink,
              border: `2px solid ${t.colors.ink}`,
              borderRadius: 10,
              padding: "16px 18px",
              cursor: "pointer",
              transition: "transform 0.15s ease",
              transform: isActive ? "translateY(-2px)" : "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = isActive ? "translateY(-2px)" : "none")}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <Icon size={20} color={isActive ? t.colors.accent2 : t.colors.accent} />
              <span style={{ fontFamily: t.fontDisplay, fontSize: 21 }}>{t.label}</span>
            </div>
            <p style={{ fontFamily: t.fontBody, fontSize: 12.5, margin: 0, opacity: 0.75, lineHeight: 1.4 }}>
              {t.tagline}
            </p>
          </button>
        );
      })}
    </div>
  );
}

function Homepage({ activeTheme, setActiveTheme, openPost }) {
  const c = THEMES[activeTheme].colors;
  const themedPosts = POSTS.filter((p) => p.theme === activeTheme);
  const featured = themedPosts[0];
  const rest = themedPosts.slice(1);

  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: "40px 28px 80px" }}>
      <div style={{ marginBottom: 30 }}>
        <p style={{ fontFamily: THEMES[activeTheme].fontBody, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: c.accent, margin: "0 0 6px", fontWeight: 700 }}>
          Choose a world to read in
        </p>
        <h1 style={{ fontFamily: THEMES[activeTheme].fontDisplay, fontSize: 17, color: c.ink, opacity: 0.6, margin: 0, fontWeight: 400, fontStyle: activeTheme === "books" ? "italic" : "normal" }}>
          Every theme on Inkwell has its own type, color, and shape — not just a new coat of paint.
        </h1>
      </div>

      <ThemePicker activeTheme={activeTheme} setActiveTheme={setActiveTheme} />

      {featured && (
        <div
          onClick={() => openPost(featured.id)}
          style={{
            cursor: "pointer",
            marginBottom: 36,
            border: `2px solid ${c.ink}`,
            borderRadius: activeTheme === "food" ? 4 : activeTheme === "travel" ? 2 : 1,
            background: c.surface,
            padding: "28px 32px",
            position: "relative",
          }}
        >
          <span
            style={{
              fontFamily: THEMES[activeTheme].fontBody,
              fontSize: 11.5,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: c.accent,
              fontWeight: 700,
            }}
          >
            Featured
          </span>
          <h2
            style={{
              fontFamily: THEMES[activeTheme].fontDisplay,
              fontSize: 38,
              color: c.ink,
              margin: "10px 0 12px",
              lineHeight: 1.1,
              fontStyle: activeTheme === "books" ? "italic" : "normal",
              textTransform: activeTheme === "travel" ? "uppercase" : "none",
            }}
          >
            {featured.title}
          </h2>
          <p style={{ fontFamily: THEMES[activeTheme].fontBody, fontSize: 16, color: c.ink, opacity: 0.78, margin: "0 0 14px", maxWidth: 640, lineHeight: 1.6 }}>
            {featured.excerpt}
          </p>
          <div style={{ display: "flex", gap: 14, fontFamily: THEMES[activeTheme].fontBody, fontSize: 13, color: c.ink, opacity: 0.6, alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Avatar name={featured.author} size={22} theme={activeTheme} /> {featured.author}
            </span>
            <span>{featured.date}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Clock size={12} /> {featured.readTime}
            </span>
          </div>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 16 }}>
        <h3 style={{ fontFamily: THEMES[activeTheme].fontDisplay, fontSize: 22, color: c.ink, margin: 0 }}>
          More from {THEMES[activeTheme].label}
        </h3>
        <span style={{ fontFamily: THEMES[activeTheme].fontBody, fontSize: 12.5, color: c.ink, opacity: 0.55 }}>
          {rest.length} {rest.length === 1 ? "post" : "posts"}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {rest.map((p) => (
          <PostCard key={p.id} post={p} onOpen={openPost} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   POST DETAIL + COMMENTS
   ============================================================ */

function CommentBox({ theme, comments, onAdd }) {
  const c = THEMES[theme].colors;
  const [text, setText] = useState("");
  const submit = () => {
    if (!text.trim()) return;
    onAdd(text.trim());
    setText("");
  };
  return (
    <div style={{ marginTop: 8 }}>
      <h4 style={{ fontFamily: THEMES[theme].fontDisplay, fontSize: 20, color: c.ink, margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8 }}>
        <MessageCircle size={17} /> {comments.length} {comments.length === 1 ? "comment" : "comments"}
      </h4>

      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 22,
          background: c.surface,
          border: `1.5px solid ${c.line}`,
          borderRadius: 10,
          padding: 10,
        }}
      >
        <Avatar name={PROFILE.name} size={32} theme={theme} />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add to the conversation..."
          rows={2}
          style={{
            flex: 1,
            resize: "none",
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: THEMES[theme].fontBody,
            fontSize: 14,
            color: c.ink,
          }}
        />
        <button
          onClick={submit}
          style={{
            alignSelf: "flex-end",
            background: c.accent,
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "8px 14px",
            display: "flex",
            alignItems: "center",
            gap: 6,
            cursor: "pointer",
            fontFamily: THEMES[theme].fontBody,
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          <Send size={13} /> Post
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {comments.length === 0 && (
          <p style={{ fontFamily: THEMES[theme].fontBody, fontSize: 13.5, color: c.ink, opacity: 0.5, fontStyle: "italic" }}>
            No comments yet. Be the first to say something.
          </p>
        )}
        {comments.map((cm) => (
          <div key={cm.id} style={{ display: "flex", gap: 10 }}>
            <Avatar name={cm.author} size={32} theme={theme} />
            <div style={{ flex: 1, background: c.surface, border: `1px solid ${c.line}`, borderRadius: 10, padding: "10px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontFamily: THEMES[theme].fontBody, fontWeight: 700, fontSize: 13.5, color: c.ink }}>{cm.author}</span>
                <span style={{ fontFamily: THEMES[theme].fontBody, fontSize: 11.5, color: c.ink, opacity: 0.5 }}>{cm.date}</span>
              </div>
              <p style={{ fontFamily: THEMES[theme].fontBody, fontSize: 14, color: c.ink, opacity: 0.85, margin: 0, lineHeight: 1.5 }}>{cm.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PostDetail({ post, theme, onBack, liked, onToggleLike, comments, onAddComment }) {
  const c = THEMES[theme].colors;
  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "36px 28px 100px" }}>
      <button
        onClick={onBack}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "transparent",
          border: "none",
          color: c.ink,
          opacity: 0.65,
          fontFamily: THEMES[theme].fontBody,
          fontSize: 13.5,
          cursor: "pointer",
          marginBottom: 24,
          padding: 0,
        }}
      >
        <ArrowLeft size={15} /> Back to {THEMES[theme].label}
      </button>

      <span style={{ fontFamily: THEMES[theme].fontBody, fontSize: 11.5, letterSpacing: "0.12em", textTransform: "uppercase", color: c.accent, fontWeight: 700 }}>
        {post.tags[0]}
      </span>

      <h1
        style={{
          fontFamily: THEMES[theme].fontDisplay,
          fontSize: theme === "travel" ? 38 : 42,
          color: c.ink,
          margin: "10px 0 18px",
          lineHeight: 1.12,
          fontStyle: theme === "books" ? "italic" : "normal",
          textTransform: theme === "travel" ? "uppercase" : "none",
        }}
      >
        {post.title}
      </h1>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28, paddingBottom: 20, borderBottom: `1px solid ${c.line}` }}>
        <Avatar name={post.author} size={40} theme={theme} />
        <div style={{ fontFamily: THEMES[theme].fontBody, fontSize: 13.5, color: c.ink }}>
          <div style={{ fontWeight: 700 }}>{post.author}</div>
          <div style={{ opacity: 0.6, fontSize: 12.5 }}>{post.date} · {post.readTime} read</div>
        </div>
      </div>

      <div style={{ fontFamily: THEMES[theme].fontBody, fontSize: 17, lineHeight: 1.85, color: c.ink }}>
        {post.body.map((para, i) => (
          <p key={i} style={{ margin: "0 0 20px" }}>{para}</p>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "8px 0 28px" }}>
        {post.tags.map((t) => (
          <span
            key={t}
            style={{
              fontFamily: THEMES[theme].fontBody,
              fontSize: 12,
              color: c.ink,
              opacity: 0.7,
              background: c.faint,
              padding: "4px 11px",
              borderRadius: 14,
            }}
          >
            #{t}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 36 }}>
        <button
          onClick={onToggleLike}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            background: liked ? c.accent : "transparent",
            color: liked ? "#fff" : c.ink,
            border: `1.5px solid ${liked ? c.accent : c.line}`,
            borderRadius: 20,
            padding: "8px 16px",
            cursor: "pointer",
            fontFamily: THEMES[theme].fontBody,
            fontSize: 13.5,
            fontWeight: 600,
          }}
        >
          <Heart size={15} fill={liked ? "#fff" : "none"} /> {post.likes + (liked ? 1 : 0)}
        </button>
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            background: "transparent",
            border: `1.5px solid ${c.line}`,
            borderRadius: 20,
            padding: "8px 16px",
            cursor: "pointer",
            color: c.ink,
            fontFamily: THEMES[theme].fontBody,
            fontSize: 13.5,
            fontWeight: 600,
          }}
        >
          <Bookmark size={15} /> Save
        </button>
      </div>

      <CommentBox theme={theme} comments={comments} onAdd={onAddComment} />
    </div>
  );
}

/* ============================================================
   PROFILE PAGE
   ============================================================ */

function ProfilePage({ activeTheme, savedPostIds, openPost }) {
  const c = THEMES[activeTheme].colors;
  const saved = POSTS.filter((p) => savedPostIds.includes(p.id));
  return (
    <div style={{ maxWidth: 780, margin: "0 auto", padding: "40px 28px 100px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          background: c.surface,
          border: `2px solid ${c.ink}`,
          borderRadius: activeTheme === "food" ? 4 : activeTheme === "travel" ? 2 : 1,
          padding: "26px 30px",
          marginBottom: 30,
        }}
      >
        <Avatar name={PROFILE.name} size={68} theme={activeTheme} />
        <div style={{ flex: 1 }}>
          <h1 style={{ fontFamily: THEMES[activeTheme].fontDisplay, fontSize: 28, color: c.ink, margin: "0 0 2px", fontStyle: activeTheme === "books" ? "italic" : "normal" }}>
            {PROFILE.name}
          </h1>
          <p style={{ fontFamily: THEMES[activeTheme].fontBody, fontSize: 13.5, color: c.accent, margin: "0 0 10px", fontWeight: 600 }}>{PROFILE.handle}</p>
          <p style={{ fontFamily: THEMES[activeTheme].fontBody, fontSize: 14.5, color: c.ink, opacity: 0.8, margin: "0 0 12px", lineHeight: 1.5, maxWidth: 480 }}>
            {PROFILE.bio}
          </p>
          <div style={{ display: "flex", gap: 18, fontFamily: THEMES[activeTheme].fontBody, fontSize: 13, color: c.ink, opacity: 0.65 }}>
            <span><strong style={{ color: c.ink, opacity: 1 }}>{PROFILE.followers}</strong> followers</span>
            <span><strong style={{ color: c.ink, opacity: 1 }}>{PROFILE.following}</strong> following</span>
            <span>{PROFILE.joined}</span>
          </div>
        </div>
      </div>

      <h3 style={{ fontFamily: THEMES[activeTheme].fontDisplay, fontSize: 22, color: c.ink, margin: "0 0 16px" }}>
        Saved posts
      </h3>

      {saved.length === 0 ? (
        <div
          style={{
            border: `1.5px dashed ${c.line}`,
            borderRadius: 10,
            padding: "32px 20px",
            textAlign: "center",
            fontFamily: THEMES[activeTheme].fontBody,
            color: c.ink,
            opacity: 0.55,
            fontSize: 14,
          }}
        >
          Nothing saved yet. Like a post to keep it here.
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
          {saved.map((p) => (
            <PostCard key={p.id} post={p} onOpen={openPost} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   COMPOSE MODAL (pop-up page)
   ============================================================ */

function ComposeModal({ activeTheme, onClose, onPublish }) {
  const c = THEMES[activeTheme].colors;
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [step, setStep] = useState("write"); // write | published

  const publish = () => {
    if (!title.trim() || !body.trim()) return;
    setStep("published");
    onPublish();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(20,16,12,0.55)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: c.bg,
          border: `2.5px solid ${c.ink}`,
          borderRadius: activeTheme === "food" ? 6 : activeTheme === "travel" ? 3 : 2,
          width: "100%",
          maxWidth: 560,
          maxHeight: "85vh",
          overflowY: "auto",
          padding: "26px 28px",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: 18,
            right: 18,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: c.ink,
            opacity: 0.6,
          }}
        >
          <X size={20} />
        </button>

        {step === "write" ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <ThemeIcon theme={activeTheme} size={18} color={c.accent} />
              <span style={{ fontFamily: THEMES[activeTheme].fontBody, fontSize: 12.5, letterSpacing: "0.1em", textTransform: "uppercase", color: c.accent, fontWeight: 700 }}>
                Writing in {THEMES[activeTheme].label}
              </span>
            </div>
            <h2 style={{ fontFamily: THEMES[activeTheme].fontDisplay, fontSize: 28, color: c.ink, margin: "8px 0 20px" }}>
              New post
            </h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give it a title..."
              style={{
                width: "100%",
                border: "none",
                borderBottom: `2px solid ${c.line}`,
                background: "transparent",
                fontFamily: THEMES[activeTheme].fontDisplay,
                fontSize: 22,
                color: c.ink,
                padding: "8px 0",
                marginBottom: 18,
                outline: "none",
                boxSizing: "border-box",
              }}
            />

            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Start writing..."
              rows={8}
              style={{
                width: "100%",
                border: `1.5px solid ${c.line}`,
                borderRadius: 8,
                background: c.surface,
                fontFamily: THEMES[activeTheme].fontBody,
                fontSize: 15,
                color: c.ink,
                padding: 14,
                outline: "none",
                resize: "vertical",
                lineHeight: 1.6,
                boxSizing: "border-box",
              }}
            />

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 20 }}>
              <button
                onClick={onClose}
                style={{
                  background: "transparent",
                  border: `1.5px solid ${c.line}`,
                  color: c.ink,
                  borderRadius: 20,
                  padding: "9px 18px",
                  fontFamily: THEMES[activeTheme].fontBody,
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Discard
              </button>
              <button
                onClick={publish}
                style={{
                  background: c.accent,
                  border: `1.5px solid ${c.ink}`,
                  color: "#fff",
                  borderRadius: 20,
                  padding: "9px 20px",
                  fontFamily: THEMES[activeTheme].fontBody,
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Publish
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "30px 10px" }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: c.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 18px",
              }}
            >
              <Star size={26} color="#fff" fill="#fff" />
            </div>
            <h2 style={{ fontFamily: THEMES[activeTheme].fontDisplay, fontSize: 24, color: c.ink, margin: "0 0 8px" }}>
              Published to {THEMES[activeTheme].label}
            </h2>
            <p style={{ fontFamily: THEMES[activeTheme].fontBody, fontSize: 14, color: c.ink, opacity: 0.7, margin: "0 0 22px" }}>
              "{title}" is live. This is a demo, so it won't appear in the feed — but that's exactly how publishing would feel.
            </p>
            <button
              onClick={onClose}
              style={{
                background: c.ink,
                border: "none",
                color: c.bg,
                borderRadius: 20,
                padding: "10px 24px",
                fontFamily: THEMES[activeTheme].fontBody,
                fontSize: 13.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */

export default function InkwellApp() {
  useGoogleFonts();
  const [activeTheme, setActiveTheme] = useState("food");
  const [view, setView] = useState({ name: "home" });
  const [composeOpen, setComposeOpen] = useState(false);
  const [likedIds, setLikedIds] = useState([]);
  const [postComments, setPostComments] = useState(() => {
    const map = {};
    POSTS.forEach((p) => (map[p.id] = p.comments));
    return map;
  });

  const c = THEMES[activeTheme].colors;

  const openPost = (id) => setView({ name: "post", id });

  const currentPost = view.name === "post" ? POSTS.find((p) => p.id === view.id) : null;

  // when opening a post from a different theme world, sync the active theme
  useEffect(() => {
    if (currentPost && currentPost.theme !== activeTheme) {
      setActiveTheme(currentPost.theme);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  const toggleLike = (id) => {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addComment = (postId, text) => {
    setPostComments((prev) => ({
      ...prev,
      [postId]: [
        ...prev[postId],
        { id: `local-${Date.now()}`, author: PROFILE.name, text, date: "just now" },
      ],
    }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: c.bg,
        transition: "background 0.25s ease",
        fontFamily: THEMES[activeTheme].fontBody,
      }}
    >
      <NavBar activeTheme={activeTheme} view={view} setView={setView} setComposeOpen={setComposeOpen} />

      {view.name === "home" && (
        <Homepage activeTheme={activeTheme} setActiveTheme={setActiveTheme} openPost={openPost} />
      )}

      {view.name === "profile" && (
        <ProfilePage activeTheme={activeTheme} savedPostIds={likedIds} openPost={openPost} />
      )}

      {view.name === "post" && currentPost && (
        <PostDetail
          post={currentPost}
          theme={currentPost.theme}
          onBack={() => setView({ name: "home" })}
          liked={likedIds.includes(currentPost.id)}
          onToggleLike={() => toggleLike(currentPost.id)}
          comments={postComments[currentPost.id] || []}
          onAddComment={(text) => addComment(currentPost.id, text)}
        />
      )}

      {composeOpen && (
        <ComposeModal
          activeTheme={activeTheme}
          onClose={() => setComposeOpen(false)}
          onPublish={() => {}}
        />
      )}
    </div>
  );
}
