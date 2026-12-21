export function Card({ children, className = '', padding = 'p-6', ...props }) {
  return (
    <div
      className={`ph-card ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
