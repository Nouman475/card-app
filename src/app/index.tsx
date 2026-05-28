import { useState, useRef, useCallback } from "react";

const SYMBOLS = [
  { id: "btc",  icon: "₿",  color: "#F7931A" },
  { id: "eth",  icon: "Ξ",  color: "#627EEA" },
  { id: "sol",  icon: "◎",  color: "#9945FF" },
  { id: "ada",  icon: "₳",  color: "#0033AD" },
  { id: "dot",  icon: "●",  color: "#E6007A" },
  { id: "avax", icon: "▲",  color: "#E84142" },
  { id: "link", icon: "⬡",  color: "#375BD2" },
  { id: "bnb",  icon: "◆",  color: "#F3BA2F" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck() {
  return shuffle(
    [...SYMBOLS, ...SYMBOLS].map((s, idx) => ({
      uid: `${s.id}-${idx}`, ...s, flipped: false, matched: false,
    }))
  );
}

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

interface CardProps {
  card: { uid: string; id: string; icon: string; color: string; flipped: boolean; matched: boolean };
  onClick: (card: CardProps['card']) => void;
  disabled: boolean;
}

function Card({ card, onClick, disabled }: CardProps) {
  const isActive = card.flipped || card.matched;
  return (
    <div
      onClick={() => !disabled && !card.matched && !card.flipped && onClick(card)}
      style={{ width: "100%", paddingBottom: "100%", position: "relative", perspective: 700, cursor: card.matched || card.flipped || disabled ? "default" : "pointer" }}
    >
      <div style={{
        position: "absolute", inset: 0,
        transition: "transform 0.4s ease",
        transformStyle: "preserve-3d",
        transform: isActive ? "rotateY(180deg)" : "rotateY(0deg)",
        borderRadius: 12,
      }}>
        {/* Back */}
        <div style={{
          position: "absolute", inset: 0, backfaceVisibility: "hidden", borderRadius: 12,
          background: "#161e2e", border: "1px solid rgba(255,255,255,0.07)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontSize: 20, opacity: 0.12, color: "#fff" }}>◈</span>
        </div>
        {/* Front */}
        <div style={{
          position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: 12,
          background: card.matched ? `rgba(${hexToRgb(card.color)},0.12)` : "#1a2236",
          border: `1px solid ${card.matched ? `rgba(${hexToRgb(card.color)},0.5)` : "rgba(255,255,255,0.1)"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.3s",
        }}>
          <span style={{
            fontSize: 28, color: card.color,
            filter: `drop-shadow(0 0 6px ${card.color})`,
          }}>{card.icon}</span>
        </div>
      </div>
    </div>
  );
}

export default function CardMatchGame() {
  const [deck, setDeck] = useState(buildDeck);
  const [selected, setSelected] = useState<CardProps['card'][]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [locked, setLocked] = useState(false);
  const [won, setWon] = useState(false);

  const handleCard = useCallback((card: CardProps['card']) => {
    if (locked) return;
    const next = [...selected, card];
    setDeck(d => d.map(c => c.uid === card.uid ? { ...c, flipped: true } : c));
    setSelected(next);

    if (next.length === 2) {
      setMoves(m => m + 1);
      setLocked(true);
      if (next[0].id === next[1].id) {
        const newMatches = matches + 1;
        setMatches(newMatches);
        setTimeout(() => {
          setDeck(d => d.map(c =>
            c.uid === next[0].uid || c.uid === next[1].uid ? { ...c, matched: true, flipped: false } : c
          ));
          setSelected([]);
          setLocked(false);
          if (newMatches === SYMBOLS.length) setWon(true);
        }, 400);
      } else {
        setTimeout(() => {
          setDeck(d => d.map(c =>
            c.uid === next[0].uid || c.uid === next[1].uid ? { ...c, flipped: false } : c
          ));
          setSelected([]);
          setLocked(false);
        }, 800);
      }
    }
  }, [selected, locked, matches]);

  const reset = () => {
    setDeck(buildDeck());
    setSelected([]);
    setMoves(0);
    setMatches(0);
    setLocked(false);
    setWon(false);
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
      <div style={{
        minHeight: "100vh", background: "#0b1120",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: 24, gap: 20,
      }}>
        {/* Stats */}
        <div style={{ display: "flex", gap: 24, color: "rgba(255,255,255,0.35)", fontSize: 13, fontFamily: "monospace" }}>
          <span>moves <b style={{ color: "#fff" }}>{moves}</b></span>
          <span>matched <b style={{ color: "#fff" }}>{matches}/{SYMBOLS.length}</b></span>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10, width: "100%", maxWidth: 360,
        }}>
          {deck.map(card => (
            <Card key={card.uid} card={card} onClick={handleCard} disabled={locked || won} />
          ))}
        </div>

        {/* Reset */}
        <button onClick={reset} style={{
          background: "none", border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 8, color: "rgba(255,255,255,0.4)", fontSize: 12,
          padding: "8px 20px", cursor: "pointer", fontFamily: "monospace",
          letterSpacing: 1, transition: "all 0.2s",
        }}
          onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; }}
          onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
        >
          restart
        </button>

        {/* Win overlay */}
        {won && (
          <div style={{
            position: "fixed", inset: 0, background: "rgba(11,17,32,0.92)",
            backdropFilter: "blur(8px)", display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: 16,
            animation: "fadeIn 0.3s ease", zIndex: 100,
          }}>
            <span style={{ fontSize: 40 }}>🎉</span>
            <span style={{ color: "#fff", fontSize: 18, fontFamily: "monospace" }}>{moves} moves</span>
            <button onClick={reset} style={{
              background: "#fff", border: "none", borderRadius: 8,
              color: "#0b1120", fontSize: 13, fontWeight: 700,
              padding: "10px 28px", cursor: "pointer", fontFamily: "monospace",
            }}>play again</button>
          </div>
        )}
      </div>
    </>
  );
}