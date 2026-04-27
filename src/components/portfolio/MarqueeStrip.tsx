const words = [
  "UX Design",
  "App Design",
  "Dashboard",
  "Wireframe",
  "User Research",
] as const;

export function MarqueeStrip() {
  const sequence = [...words, ...words, ...words].join(" + ");
  return (
    <div className="w-full overflow-hidden bg-[#fd853a] py-5 text-white">
      <div
        className="whitespace-nowrap text-lg font-semibold tracking-wide"
        style={{ animation: "marquee 28s linear infinite" }}
      >
        <span className="inline-block pr-16">{sequence}</span>
        <span className="inline-block pr-16">{sequence}</span>
      </div>
    </div>
  );
}
