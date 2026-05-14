import React from "react";
import { Sequence } from "remotion";
import { FileText, Workflow, Sparkles, Plug } from "lucide-react";
import { BaseSlide } from "../theme/BaseSlide";
import {
  Eyebrow,
  Heading,
  Lede,
  Underline,
  useReveal,
} from "../theme/primitives";
import { colors } from "../theme/tokens";

const FPS = 30;
const sec = (s: number) => Math.round(s * FPS);

export const Part06Closing: React.FC = () => {
  return (
    <>
      {/* Scene 1: Recap intro — 0.0s → 7.0s (210f) */}
      <Sequence from={0} durationInFrames={sec(7)} name="RecapTitle">
        <BaseSlide partIndex={6} totalParts={6} partLabel="RECAP">
          <RecapTitleScene />
        </BaseSlide>
      </Sequence>

      {/* Scene 2: Four staggered rows — 7.0s → 18.08s */}
      <Sequence from={sec(7)} durationInFrames={sec(11.08)} name="RecapFour">
        <BaseSlide partIndex={6} totalParts={6} partLabel="RECAP">
          <RecapFourScene />
        </BaseSlide>
      </Sequence>

      {/* Scene 3: Goodbye — 18.08s → 30.635s */}
      <Sequence
        from={sec(18.08)}
        durationInFrames={Math.round(12.555 * FPS)}
        name="Goodbye"
      >
        <BaseSlide partIndex={6} totalParts={6} partLabel="RECAP">
          <GoodbyeScene />
        </BaseSlide>
      </Sequence>
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 — Recap intro
// ─────────────────────────────────────────────────────────────────────────────

const RecapTitleScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>RECAP · 4가지 정리</Eyebrow>
      <Heading delay={8}>
        한 번에 <Underline>정리합니다.</Underline>
      </Heading>
      <Lede delay={22} maxWidth={1300}>
        지금까지 살펴본 4가지를
        <br />
        한 호흡으로 다시 짚어봅니다.
      </Lede>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 — The four, as a vertical checklist
// Scene starts at global 7s. Each row reveals when the narrator names it.
// Narration vs scene-local delay:
//   Row 1 (CLAUDE.md) → narration 7.0s → local 0.0s   → 0f
//   Row 2 (Subagent) → narration 12.0s → local 5.0s   → 150f
//   Row 3 (Skill)    → narration 16.0s → local 9.0s   → 270f
//   Row 4 (MCP)      → narration 20.0s → local 13.0s  → 390f
// ─────────────────────────────────────────────────────────────────────────────

type RecapRow = {
  num: string;
  title: string;
  tail: React.ReactNode;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  delayFrames: number;
};

const RECAP_ROWS: RecapRow[] = [
  {
    num: "01",
    title: "CLAUDE.md",
    tail: (
      <>
        AI에게 <Underline>기억력.</Underline>
      </>
    ),
    Icon: FileText,
    delayFrames: 0,
  },
  {
    num: "02",
    title: "Subagent",
    tail: (
      <>
        <Underline>분업.</Underline>
      </>
    ),
    Icon: Workflow,
    delayFrames: 93,
  },
  {
    num: "03",
    title: "Skill",
    tail: (
      <>
        <Underline>반복</Underline>을 줄이기.
      </>
    ),
    Icon: Sparkles,
    delayFrames: 153,
  },
  {
    num: "04",
    title: "MCP",
    tail: (
      <>
        <Underline>외부 시스템</Underline>과 연결.
      </>
    ),
    Icon: Plug,
    delayFrames: 243,
  },
];

const RecapFourScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={0}>네 가지, 한 줄씩</Eyebrow>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 22,
          marginTop: 8,
        }}
      >
        {RECAP_ROWS.map((row) => (
          <RecapRowItem key={row.num} row={row} />
        ))}
      </div>
    </div>
  );
};

const RecapRowItem: React.FC<{ row: RecapRow }> = ({ row }) => {
  const { opacity, y } = useReveal(row.delayFrames, 26);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "flex",
        alignItems: "center",
        gap: 32,
        padding: "26px 36px",
        background: "#fff",
        border: `2px solid ${colors.ink}`,
        borderRadius: 20,
        boxShadow: `10px 10px 0 ${colors.ink}`,
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 4,
          fontVariantNumeric: "tabular-nums",
          color: colors.ink,
          minWidth: 56,
        }}
      >
        {row.num}
      </div>
      <div
        style={{
          width: 72,
          height: 72,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
          color: colors.ink,
        }}
      >
        <row.Icon size={56} strokeWidth={1.8} />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          flexWrap: "wrap",
          gap: "0 18px",
          fontSize: 52,
          lineHeight: 1.15,
          letterSpacing: -0.6,
        }}
      >
        <span style={{ fontWeight: 800, color: colors.ink }}>{row.title}</span>
        <span
          style={{
            fontSize: 32,
            fontWeight: 500,
            color: colors.ink2,
          }}
        >
          → {row.tail}
        </span>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 — Goodbye
// Scene starts at global 24s.
//   24.0–28.0 → 워크숍에서 직접 손으로 만져봅니다.
//   28.0–30.6 → 토요일에 뵙겠습니다. 감사합니다.
// Local delays in frames: ~6, ~120, ~165
// ─────────────────────────────────────────────────────────────────────────────

const GoodbyeScene: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 36,
      }}
    >
      <FadeUp delay={4}>
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: -2,
            lineHeight: 1.05,
            color: colors.ink,
          }}
        >
          워크숍에서 직접 <Underline>손으로</Underline> 만져봅니다.
        </div>
      </FadeUp>

      <FadeUp delay={240}>
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: -0.8,
            color: colors.ink2,
          }}
        >
          토요일에 뵙겠습니다.
        </div>
      </FadeUp>

      <FadeUp delay={300}>
        <div
          style={{
            fontSize: 26,
            fontWeight: 500,
            color: colors.muted,
            letterSpacing: 2.4,
            textTransform: "uppercase",
            marginTop: 12,
          }}
        >
          감사합니다
        </div>
      </FadeUp>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Local reveal helper (mirrors Part01 pattern)
// ─────────────────────────────────────────────────────────────────────────────

const FadeUp: React.FC<{ delay?: number; children: React.ReactNode }> = ({
  delay = 0,
  children,
}) => {
  const { opacity, y } = useReveal(delay, 24);
  return (
    <span
      style={{
        display: "inline-block",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      {children}
    </span>
  );
};
