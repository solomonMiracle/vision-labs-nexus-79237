import * as React from "react";

interface LoaderProps {
  size?: number; 
  text?: string;
}

export const AILoader: React.FC<LoaderProps> = ({ size = 180, text = "Connecting..." }) => {
  const letters = text.split("");

  return (
    <>
      <style>{`
        @keyframes loaderCircle {
          0% {
            transform: rotate(90deg);
            box-shadow:
              0 6px 12px 0 hsl(var(--primary)) inset,
              0 12px 18px 0 hsl(var(--primary) / 0.8) inset,
              0 36px 36px 0 hsl(var(--primary) / 0.6) inset,
              0 0 3px 1.2px hsl(var(--primary) / 0.3),
              0 0 6px 1.8px hsl(var(--primary) / 0.2);
          }
          50% {
            transform: rotate(270deg);
            box-shadow:
              0 6px 12px 0 hsl(var(--primary) / 0.9) inset,
              0 12px 6px 0 hsl(var(--primary) / 0.7) inset,
              0 24px 36px 0 hsl(var(--primary) / 0.8) inset,
              0 0 3px 1.2px hsl(var(--primary) / 0.3),
              0 0 6px 1.8px hsl(var(--primary) / 0.2);
          }
          100% {
            transform: rotate(450deg);
            box-shadow:
              0 6px 12px 0 hsl(var(--primary)) inset,
              0 12px 18px 0 hsl(var(--primary) / 0.8) inset,
              0 36px 36px 0 hsl(var(--primary) / 0.6) inset,
              0 0 3px 1.2px hsl(var(--primary) / 0.3),
              0 0 6px 1.8px hsl(var(--primary) / 0.2);
          }
        }

        @keyframes loaderLetter {
          0%,
          100% {
            opacity: 0.4;
            transform: translateY(0);
          }
          20% {
            opacity: 1;
            transform: scale(1.15);
          }
          40% {
            opacity: 0.7;
            transform: translateY(0);
          }
        }

        .animate-loaderCircle {
          animation: loaderCircle 5s linear infinite;
        }

        .animate-loaderLetter {
          animation: loaderLetter 3s infinite;
        }
      `}</style>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-primary/10 via-background to-background">
        <div
          className="relative flex items-center justify-center font-sans select-none"
          style={{ width: size, height: size }}
        >
          {letters.map((letter, index) => (
            <span
              key={index}
              className="inline-block text-foreground opacity-40 animate-loaderLetter"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {letter}
            </span>
          ))}

          <div
            className="absolute inset-0 rounded-full animate-loaderCircle"
          ></div>
        </div>
      </div>
    </>
  );
};
