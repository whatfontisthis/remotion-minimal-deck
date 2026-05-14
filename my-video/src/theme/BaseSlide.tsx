import React from "react";
import { AbsoluteFill } from "remotion";
import { colors, fonts } from "./tokens";
import { FontLoader } from "./fonts";

type Props = {
  partIndex: number; // 1..6
  totalParts?: number; // default 6
  partLabel: string; // e.g., "PART 02 · CLAUDE.md"
  children: React.ReactNode;
  hideChrome?: boolean; // for full-bleed intros/closings
};

export const BaseSlide: React.FC<Props> = ({
  partIndex,
  totalParts = 6,
  partLabel,
  children,
  hideChrome = false,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        fontFamily: fonts.sans,
        color: colors.ink,
        fontFeatureSettings: "'ss06','ss03'",
      }}
    >
      <FontLoader />

      {/* Grid background */}
      <AbsoluteFill
        style={{
          backgroundImage: [
            `linear-gradient(${colors.gridLine} 1px, transparent 1px)`,
            `linear-gradient(90deg, ${colors.gridLine} 1px, transparent 1px)`,
            `linear-gradient(${colors.gridLineStrong} 1px, transparent 1px)`,
            `linear-gradient(90deg, ${colors.gridLineStrong} 1px, transparent 1px)`,
          ].join(","),
          backgroundSize: "40px 40px, 40px 40px, 200px 200px, 200px 200px",
          backgroundPosition: "-1px -1px",
          maskImage:
            "radial-gradient(120% 100% at 50% 50%, #000 60%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(120% 100% at 50% 50%, #000 60%, transparent 100%)",
        }}
      />

      {!hideChrome && (
        <>
          <Topbar partIndex={partIndex} totalParts={totalParts} />
          <Footer partIndex={partIndex} totalParts={totalParts} />
        </>
      )}

      <AbsoluteFill
        style={{
          padding: hideChrome ? 0 : "140px 144px 110px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};


const BREADCRUMB_ITEMS = [
  { label: "intro", index: 1 },
  { label: "claude.md", index: 2 },
  { label: "subagent", index: 3 },
  { label: "skill", index: 4 },
  { label: "mcp", index: 5 },
  { label: "outro", index: 6 },
];

const Topbar: React.FC<{ partIndex: number; totalParts: number }> = ({
  partIndex,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 56,
        left: 144,
        right: 144,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 2,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {BREADCRUMB_ITEMS.map((item, i) => {
          const isActive = item.index === partIndex;
          return (
            <React.Fragment key={item.label}>
              {i > 0 && (
                <span style={{ color: colors.rule, fontSize: 18, fontWeight: 400 }}>
                  /
                </span>
              )}
              <span
                style={{
                  fontSize: 18,
                  fontWeight: isActive ? 800 : 500,
                  letterSpacing: isActive ? 0.4 : 0.2,
                  color: isActive ? colors.ink : colors.muted,
                  textTransform: "uppercase",
                }}
              >
                {item.label}
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const Footer: React.FC<{ partIndex: number; totalParts: number }> = ({
  partIndex,
  totalParts,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 48,
        left: 144,
        right: 144,
        display: "flex",
        justifyContent: "space-between",
        color: colors.muted,
        fontSize: 18,
        letterSpacing: 0.15,
        textTransform: "uppercase",
        zIndex: 2,
      }}
    >
      <span>quietoperatorslab.com</span>
      <span style={{ fontVariantNumeric: "tabular-nums" }}>
        {String(partIndex).padStart(2, "0")} / {String(totalParts).padStart(2, "0")}
      </span>
    </div>
  );
};
