import { useRef, MouseEvent, ReactNode, CSSProperties } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  strength?: number;
  style?: CSSProperties;
};

const MagneticButton = ({
  children,
  className = "",
  href,
  onClick,
  target,
  rel,
  strength = 0.35,
  style,
}: Props) => {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  };

  const common = {
    className: `inline-block will-change-transform transition-transform duration-300 ease-out ${className}`,
    style,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    "data-cursor": "hover",
  } as const;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        {...common}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      {...common}
    >
      {children}
    </button>
  );
};

export default MagneticButton;