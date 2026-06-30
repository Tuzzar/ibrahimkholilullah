import { Link } from "react-router-dom";
import logoAsset from "@/assets/logo.webp.asset.json";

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
  size = 34,
  className = "",
  textClassName = "font-serif-display text-lg font-light text-tx tracking-wide",
}: LogoProps) => {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={logoAsset.url}
        alt="Ibrahim Kholilullah Logo"
        width={size}
        height={size}
        className="object-contain select-none"
        style={{ height: size, width: size }}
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