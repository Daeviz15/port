const FloatingElements = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float opacity-60" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-float opacity-40"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-3/4 left-1/6 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-float opacity-30"
        style={{ animationDelay: "4s" }}
      />

      {/* Small floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Geometric shapes */}
      <div
        className="absolute top-1/3 right-1/3 w-8 h-8 border border-secondary/20 rotate-45 animate-float opacity-30"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-1/3 left-1/3 w-6 h-6 border border-primary/20 rotate-12 animate-float opacity-40"
        style={{ animationDelay: "3s" }}
      />
    </div>
  )
}

export default FloatingElements
