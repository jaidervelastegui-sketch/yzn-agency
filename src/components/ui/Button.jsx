export default function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const baseClasses =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full border px-7 py-3.5 text-[0.72rem] font-bold uppercase tracking-[0.26em] transition-all duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-pink active:scale-[0.98]";

  const variants = {
    primary: "border-transparent bg-white text-black hover:bg-neon-pink hover:text-white hover:shadow-[0_0_40px_rgba(255,54,184,0.4)]",
    secondary: "border-white/12 bg-white/[0.05] text-white hover:border-neon-pink/38 hover:bg-white/[0.09] hover:text-neon-pink hover:shadow-[0_0_38px_rgba(255,54,184,0.12)]",
    dark: "border-transparent bg-black text-white-editorial hover:bg-neon-pink hover:text-white hover:shadow-[0_0_40px_rgba(255,54,184,0.4)]",
    line: "border-currentColor bg-transparent",
  };

  const classes = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  const content = (
    <>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
    </>
  );

  if (href) {
    return (
      <a className={classes} data-motion-button href={href} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} data-motion-button type={type} {...props}>
      {content}
    </button>
  );
}