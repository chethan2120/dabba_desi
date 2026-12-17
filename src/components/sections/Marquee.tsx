const ITEMS = ["DABBA DESI", "GOOD FOOD", "HAPPY MOOD", "HOME-STYLE TIFFIN", "CHURCH STREET", "FRESHLY PREPARED"];

// Enough repeats that the strip stays full on very wide screens.
const COPIES = 4;

export function Marquee() {
  const row = Array.from({ length: COPIES }, () => ITEMS).flat();

  return (
    <div className="max-w-full overflow-hidden bg-tomato text-cream" aria-hidden="true">
      <div className="marquee-track py-3 md:py-4" style={{ "--loop-copies": COPIES } as React.CSSProperties}>
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="mx-4 flex items-center gap-4 text-xl font-semibold md:text-2xl">
            {item}
            <span className="text-haldi">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
