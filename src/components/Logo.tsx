import { Link } from "react-router-dom";

const LOGO_URL = "/logo-white.png";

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
  textClassName = "text-tx",
}: LogoProps) => {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={LOGO_URL}
        alt="Ibrahim Kholilullah Logo"
        width={size}
        height={size}
        className="object-contain select-none drop-shadow-[0_0_10px_hsl(var(--gold)/0.18)]"
        style={{ height: size, width: size }}
        draggable={false}
      />
      {showText && (
        <span
          className={`text-xl font-bold uppercase tracking-tight leading-none ${textClassName}`}
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          Ibrahim
        </span>
      )}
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