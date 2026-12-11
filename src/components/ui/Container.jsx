export default function Container({ children, className = "", ...props }) {
  return (
    <div
      className={`wrap ${className}`}
      data-motion-container
      {...props}
    >
      {children}
    </div>
  );
}