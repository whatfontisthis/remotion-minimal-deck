import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "./tokens";

export const Eyebrow: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => {
  const { opacity, y } = useReveal(delay);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        color: colors.ink,
        fontWeight: 800,
        letterSpacing: 4.4,
        fontSize: 24,
        textTransform: "uppercase",
        marginBottom: 36,
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <span
        style={{
          width: 42,
          height: 2,
          background: colors.ink,
          display: "inline-block",
        }}
      />
      {children}
    </div>
  );
};

export const Heading: React.FC<{
  children: React.ReactNode;
  delay?: number;
  size?: "xl" | "lg";
}> = ({ children, delay = 4, size = "xl" }) => {
  const { opacity, y } = useReveal(delay);
  return (
    <h1
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        margin: 0,
        fontSize: size === "xl" ? 138 : 104,
        lineHeight: 0.96,
        letterSpacing: -2.4,
        fontWeight: 800,
        color: colors.ink,
        marginBottom: 32,
      }}
    >
      {children}
    </h1>
  );
};

export const Underline: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <span style={{ position: "relative", display: "inline-block" }}>
    <span
      style={{
        position: "absolute",
        left: -6,
        right: -6,
        bottom: "0.08em",
        height: "0.18em",
        background: colors.ink,
        opacity: 0.14,
        borderRadius: 4,
        zIndex: -1,
      }}
    />
    {children}
  </span>
);

export const Lede: React.FC<{ children: React.ReactNode; delay?: number; maxWidth?: number }> = ({
  children,
  delay = 8,
  maxWidth = 1200,
}) => {
  const { opacity, y } = useReveal(delay);
  return (
    <p
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        fontSize: 42,
        lineHeight: 1.45,
        color: colors.ink2,
        fontWeight: 500,
        maxWidth,
        margin: "0 0 56px",
      }}
    >
      {children}
    </p>
  );
};

type CardProps = {
  num?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  icon?: React.ReactNode;
  delay?: number;
  accent?: boolean;
};

export const Card: React.FC<CardProps> = ({
  num,
  title,
  description,
  icon,
  delay = 0,
  accent = false,
}) => {
  const { opacity, y } = useReveal(delay);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        background: accent ? colors.ink : "#fff",
        color: accent ? "#fff" : colors.ink,
        border: `2px solid ${colors.ink}`,
        borderRadius: 22,
        padding: "44px 46px",
        boxShadow: `14px 14px 0 ${colors.ink}`,
        display: "flex",
        flexDirection: "column",
        gap: 18,
        minHeight: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        {num !== undefined && (
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 4,
              fontVariantNumeric: "tabular-nums",
              color: accent ? "#fff" : colors.ink,
            }}
          >
            {num}
            <div
              style={{
                width: 36,
                height: 2,
                background: accent ? "#fff" : colors.ink,
                marginTop: 14,
              }}
            />
          </div>
        )}
        {icon && (
          <div
            style={{
              width: 64,
              height: 64,
              display: "grid",
              placeItems: "center",
              color: accent ? "#fff" : colors.ink,
            }}
          >
            {icon}
          </div>
        )}
      </div>
      <div
        style={{
          fontWeight: 800,
          fontSize: 52,
          letterSpacing: -0.6,
          lineHeight: 1.05,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 26,
          lineHeight: 1.5,
          fontWeight: 500,
          color: accent ? "#e5e5e5" : colors.ink2,
        }}
      >
        {description}
      </div>
    </div>
  );
};

export const useReveal = (
  delayFrames: number = 0,
  durationFrames: number = 20,
) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delayFrames,
    fps,
    config: { damping: 18, stiffness: 90, mass: 0.6 },
    durationInFrames: durationFrames,
  });
  const opacity = interpolate(s, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(s, [0, 1], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { opacity, y, progress: s };
};

export const CodeBlock: React.FC<{
  path?: string;
  language?: string;
  children: React.ReactNode;
  delay?: number;
}> = ({ path, language = "md", children, delay = 0 }) => {
  const { opacity, y } = useReveal(delay);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        background: "#fff",
        border: `2px solid ${colors.ink}`,
        borderRadius: 16,
        boxShadow: `12px 12px 0 ${colors.ink}`,
        overflow: "hidden",
        fontFamily:
          "'D2Coding','JetBrains Mono','Fira Code',ui-monospace,monospace",
        fontSize: 24,
      }}
    >
      {path && (
        <div
          style={{
            background: colors.ink,
            color: "#fff",
            padding: "10px 22px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: 0.6,
          }}
        >
          <span style={{ opacity: 0.85 }}>{path}</span>
          <span style={{ opacity: 0.6, fontSize: 14, letterSpacing: 1.4 }}>
            {language.toUpperCase()}
          </span>
        </div>
      )}
      <div
        style={{
          padding: "26px 30px",
          lineHeight: 1.7,
          color: colors.ink,
          whiteSpace: "pre-wrap",
        }}
      >
        {children}
      </div>
    </div>
  );
};
