interface MarqueeProps {
  items: string[];
  speed?: number; // seconds per loop
}

const Marquee = ({ items, speed = 40 }: MarqueeProps) => {
  const row = (
    <div className="flex shrink-0 items-center gap-16 px-8">
      {items.map((it, i) => (
        <span
          key={i}
          className="flex items-center gap-16 font-serif-display italic text-3xl md:text-5xl font-light text-tx whitespace-nowrap"
        >
          {it}
          <span className="text-gold not-italic font-body text-xs tracking-[4px]">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden py-10 border-y border-border bg-bgc/30 select-none">
      <div
        className="flex w-max animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {row}
        {row}
      </div>
    </div>
  );
};

export default Marquee;
