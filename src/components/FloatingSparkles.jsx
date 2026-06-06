export default function FloatingSparkles() {

    const sparkles =
      Array.from({ length: 30 });
  
    return (
      <>
        {sparkles.map((_, index) => (
          <div
            key={index}
            className="sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay:
                `${Math.random() * 5}s`
            }}
          />
        ))}
      </>
    );
  }