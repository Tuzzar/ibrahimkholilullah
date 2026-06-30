import { Link } from "react-router-dom";

const LOGO_URL = "/logo.webp";

interface LogoProps {
  to?: string;
  showText?: boolean;
  size?: number;
  className?: string;
  textClassName?: string;
}

const Logo = ({
  to = "/",
  showText = true,
  size = 44,
  className = "",
  textClassName = "font-serif-display text-lg font-light text-tx tracking-wide",
}: LogoProps) => {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={LOGO_URL}
        alt="Ibrahim Kholilullah Logo"
        width={size}
        height={size}
        className="object-contain select-none"
        style={{ height: size, width: size, filter: "brightness(0) invert(1)" }}
        draggable={false}
      />
      {showText && <span className={textClassName}>Ibrahim Kholilullah</span>}
    </span>
  );

  if (!to) return content;
  return (
    <Link to={to} className="inline-flex items-center">
      {content}
    </Link>
  );
};

export default Logo;