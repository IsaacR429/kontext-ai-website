import { Link } from "react-router-dom";
import ArrowIcon from "./ArrowIcon.jsx";

const variants = {
  primary: `
    border border-transparent
    bg-[var(--bmc-action)] text-white
    hover:bg-[var(--bmc-blue)]
  `,
  secondary: `
    border border-[var(--bmc-border)]
    bg-white text-[var(--bmc-dark)]
    hover:bg-[var(--bmc-surface)]
  `,
  light: `
    border border-transparent
    bg-white text-[var(--bmc-dark)]
    hover:bg-[var(--bmc-surface)]
  `,
  outlineLight: `
    border border-white/30
    bg-white/5 text-white
    backdrop-blur-sm
    hover:border-white/60 hover:bg-white/10
  `,
};

export default function ActionLink({
  to,
  children,
  variant = "primary",
  className = "",
  onClick,
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={[
        "group inline-flex min-h-11 items-center justify-between",
        "gap-4 rounded-[var(--bmc-radius-md)] px-5 py-3",
        "text-sm font-semibold",
        "transition-colors duration-300",
        variants[variant] ?? variants.primary,
        className,
      ].join(" ")}
    >
      <span>{children}</span>

      <ArrowIcon
        className="
          transition-transform duration-300
          group-hover:translate-x-1
        "
      />
    </Link>
  );
}