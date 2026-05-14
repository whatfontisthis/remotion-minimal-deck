import React from "react";
import { Sequence } from "remotion";
import { Mail, FileText, User, ArrowRight, Plug } from "lucide-react";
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

export const Part05Mcp: React.FC = () => {
  return (
    <>
      {/* Scene 1 — Title (0 - 11s) */}
      <Sequence from={0} durationInFrames={sec(11)} name="Title">
        <BaseSlide partIndex={5} totalParts={6} partLabel="PART 04 · MCP">
          <TitleScene />
        </BaseSlide>
      </Sequence>

      {/* Scene 2 — USB-C analogy (11 - 28s) */}
      <Sequence from={sec(11)} durationInFrames={sec(17)} name="UsbCAnalogy">
        <BaseSlide partIndex={5} totalParts={6} partLabel="PART 04 · MCP">
          <UsbCScene />
        </BaseSlide>
      </Sequence>

      {/* Scene 3 — Before MCP (28 - 55s) */}
      <Sequence from={sec(28)} durationInFrames={sec(27)} name="BeforeMcp">
        <BaseSlide partIndex={5} totalParts={6} partLabel="PART 04 · MCP">
          <BeforeMcpScene />
        </BaseSlide>
      </Sequence>

      {/* Scene 4 — After MCP (55 - 62.165s) */}
      <Sequence from={sec(55)} durationInFrames={sec(7.165)} name="AfterMcp">
        <BaseSlide partIndex={5} totalParts={6} partLabel="PART 04 · MCP">
          <AfterMcpScene />
        </BaseSlide>
      </Sequence>
    </>
  );
};

/* ---------- Scene 1: Title ---------- */
const TitleScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>
        04 · <span style={{ fontSize: 38, color: "#C75000", letterSpacing: 2 }}>MCP</span>
      </Eyebrow>
      <FadeUp delay={14}>
        <div
          style={{
            fontSize: 36,
            fontWeight: 600,
            color: colors.muted,
            letterSpacing: -0.4,
            marginBottom: 28,
          }}
        >
          세 글자만 보면 어렵지만…
        </div>
      </FadeUp>
      <Heading delay={26}>
        <Underline>비유 하나</Underline>면<br />
        끝납니다.
      </Heading>
    </div>
  );
};

/* ---------- Scene 2: USB-C analogy ---------- */
const UsbCScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>ANALOGY</Eyebrow>
      <div
        style={{
          fontSize: 96,
          fontWeight: 800,
          letterSpacing: -1.8,
          lineHeight: 1.02,
          marginBottom: 64,
        }}
      >
        <FadeUp delay={10}>
          MCP <span style={{ color: colors.muted }}>=</span>{" "}
          <Underline>AI의 USB-C</Underline>.
        </FadeUp>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
          alignItems: "stretch",
        }}
      >
        {/* BEFORE: messy cables */}
        <Panel delay={26} label="예전 — 케이블이 제각각.">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              gap: 18,
              padding: "12px 4px 0",
              color: colors.ink,
            }}
          >
            <CableMicroUsb stagger={32} />
            <CableUsbA stagger={38} />
            <CableLightning stagger={44} />
            <CableBarrel stagger={50} />
          </div>
        </Panel>

        {/* AFTER: one USB-C */}
        <Panel delay={60} label="USB-C — 한 포트로 통일.">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px 0 0",
              color: colors.ink,
            }}
          >
            <CableUsbC stagger={70} />
          </div>
        </Panel>
      </div>
    </div>
  );
};

const Panel: React.FC<{
  children: React.ReactNode;
  label: string;
  delay: number;
}> = ({ children, label, delay }) => {
  const { opacity, y } = useReveal(delay);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        background: "#fff",
        border: `2px solid ${colors.ink}`,
        borderRadius: 22,
        boxShadow: `12px 12px 0 ${colors.ink}`,
        padding: "30px 32px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 22,
        minHeight: 360,
      }}
    >
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        {children}
      </div>
      <div
        style={{
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: -0.3,
          color: colors.ink,
          borderTop: `1.5px solid ${colors.rule}`,
          paddingTop: 18,
        }}
      >
        {label}
      </div>
    </div>
  );
};

/* ---------- Cable SVGs (black line on white) ---------- */

const cableProps = {
  stroke: "currentColor",
  strokeWidth: 1.8,
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const CableMicroUsb: React.FC<{ stagger: number }> = ({ stagger }) => {
  const { opacity, y } = useReveal(stagger);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <svg width="120" height="160" viewBox="0 0 120 160" {...cableProps}>
        {/* cord */}
        <path d="M60 0 V 60" />
        {/* housing */}
        <rect x="36" y="60" width="48" height="44" rx="4" />
        {/* connector tip — trapezoid */}
        <path d="M44 104 L 50 130 L 70 130 L 76 104 Z" />
        <line x1="52" y1="112" x2="68" y2="112" />
      </svg>
      <span style={{ fontSize: 14, fontWeight: 600, color: colors.muted }}>
        micro-USB
      </span>
    </div>
  );
};

const CableUsbA: React.FC<{ stagger: number }> = ({ stagger }) => {
  const { opacity, y } = useReveal(stagger);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <svg width="120" height="160" viewBox="0 0 120 160" {...cableProps}>
        <path d="M60 0 V 56" />
        <rect x="34" y="56" width="52" height="44" rx="4" />
        {/* USB-A rectangular tip */}
        <rect x="38" y="100" width="44" height="36" rx="2" />
        <line x1="46" y1="110" x2="74" y2="110" />
        <line x1="46" y1="118" x2="74" y2="118" />
      </svg>
      <span style={{ fontSize: 14, fontWeight: 600, color: colors.muted }}>
        USB-A
      </span>
    </div>
  );
};

const CableLightning: React.FC<{ stagger: number }> = ({ stagger }) => {
  const { opacity, y } = useReveal(stagger);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <svg width="120" height="160" viewBox="0 0 120 160" {...cableProps}>
        <path d="M60 0 V 64" />
        <rect x="40" y="64" width="40" height="36" rx="6" />
        {/* thin flat tip */}
        <rect x="46" y="100" width="28" height="28" rx="3" />
        <line x1="52" y1="112" x2="68" y2="112" />
      </svg>
      <span style={{ fontSize: 14, fontWeight: 600, color: colors.muted }}>
        Lightning
      </span>
    </div>
  );
};

const CableBarrel: React.FC<{ stagger: number }> = ({ stagger }) => {
  const { opacity, y } = useReveal(stagger);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <svg width="120" height="160" viewBox="0 0 120 160" {...cableProps}>
        <path d="M60 0 V 62" />
        <rect x="38" y="62" width="44" height="40" rx="4" />
        {/* barrel jack */}
        <rect x="52" y="102" width="16" height="34" rx="2" />
        <circle cx="60" cy="120" r="3" />
      </svg>
      <span style={{ fontSize: 14, fontWeight: 600, color: colors.muted }}>
        Barrel
      </span>
    </div>
  );
};

const CableUsbC: React.FC<{ stagger: number }> = ({ stagger }) => {
  const { opacity, y } = useReveal(stagger);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
      }}
    >
      <svg width="220" height="220" viewBox="0 0 220 220" {...cableProps}>
        <path d="M110 8 V 80" strokeWidth="2.2" />
        <rect x="62" y="80" width="96" height="64" rx="8" strokeWidth="2.2" />
        {/* oval USB-C tip */}
        <rect x="72" y="144" width="76" height="36" rx="18" strokeWidth="2.2" />
        <rect x="86" y="156" width="48" height="12" rx="6" strokeWidth="2" />
      </svg>
      <span
        style={{
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 0.4,
          color: colors.ink,
          border: `2px solid ${colors.ink}`,
          padding: "6px 14px",
          borderRadius: 999,
        }}
      >
        USB-C
      </span>
    </div>
  );
};

/* ---------- Scene 3: Before MCP — human as cable ---------- */
const BeforeMcpScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>BEFORE — MCP가 없던 시절</Eyebrow>
      <Heading delay={8} size="lg">
        결국 <Underline>사람이 케이블</Underline>이었습니다.
      </Heading>

      <Lede delay={20} maxWidth={1500}>
        AI가 쓰는 언어와 노션·지메일이 쓰는 언어가 달라서,
        <br />
        직접 작업할 수 없었거든요.
      </Lede>

      {/* Chain of steps */}
      <div
        style={{
          display: "flex",
          alignItems: "stretch",
          justifyContent: "space-between",
          gap: 10,
          marginTop: 16,
        }}
      >
        <ChainBox delay={36} icon={<Mail size={42} strokeWidth={1.8} />} label="Gmail" sub="열고" />
        <ChainArrow delay={44} caption="복사" />
        <ChainBox
          delay={52}
          icon={<User size={42} strokeWidth={1.8} />}
          label="사람"
          sub="옮겨붙임"
          accent
        />
        <ChainArrow delay={60} caption="붙여넣기" />
        <ChainBox
          delay={68}
          icon={<Plug size={42} strokeWidth={1.8} />}
          label="Claude"
          sub="답"
        />
        <ChainArrow delay={76} caption="다시 복사" />
        <ChainBox delay={84} icon={<FileText size={42} strokeWidth={1.8} />} label="Notion" sub="정리" />
      </div>

      <FadeUp delay={96}>
        <div
          style={{
            marginTop: 36,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            border: `2px solid ${colors.ink}`,
            background: "#fff",
            borderRadius: 999,
            padding: "12px 22px",
            fontWeight: 700,
            fontSize: 24,
            boxShadow: `6px 6px 0 ${colors.ink}`,
          }}
        >
          <User size={26} strokeWidth={1.8} />
          결국 사람이 케이블 역할.
        </div>
      </FadeUp>
    </div>
  );
};

const ChainBox: React.FC<{
  delay: number;
  icon: React.ReactNode;
  label: string;
  sub: string;
  accent?: boolean;
}> = ({ delay, icon, label, sub, accent = false }) => {
  const { opacity, y } = useReveal(delay);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        flex: "0 0 200px",
        background: accent ? colors.ink : "#fff",
        color: accent ? "#fff" : colors.ink,
        border: `2px solid ${colors.ink}`,
        borderRadius: 16,
        boxShadow: `8px 8px 0 ${colors.ink}`,
        padding: "22px 18px 18px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        minHeight: 170,
      }}
    >
      <div style={{ marginBottom: 4 }}>{icon}</div>
      <div style={{ fontWeight: 800, fontSize: 28, letterSpacing: -0.3 }}>
        {label}
      </div>
      <div
        style={{
          fontSize: 18,
          fontWeight: 500,
          color: accent ? "#cfcfcf" : colors.muted,
        }}
      >
        {sub}
      </div>
    </div>
  );
};

const ChainArrow: React.FC<{ delay: number; caption: string }> = ({
  delay,
  caption,
}) => {
  const { opacity, y } = useReveal(delay);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        flex: "0 0 90px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        color: colors.ink,
      }}
    >
      <ArrowRight size={42} strokeWidth={1.8} />
      <span
        style={{
          fontSize: 16,
          fontWeight: 600,
          color: colors.muted,
          letterSpacing: -0.2,
        }}
      >
        {caption}
      </span>
    </div>
  );
};

/* ---------- Scene 4: After MCP ---------- */
const AfterMcpScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>AFTER — MCP 연결 후</Eyebrow>
      <div
        style={{
          fontSize: 96,
          fontWeight: 800,
          letterSpacing: -1.8,
          lineHeight: 1.02,
          marginBottom: 56,
        }}
      >
        <FadeUp delay={8}>
          이제 클로드가 <Underline>직접</Underline>
          <br />
          읽고 씁니다.
        </FadeUp>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <AfterBox delay={18} icon={<Mail size={56} strokeWidth={1.8} />} label="Gmail" />
        <McpConnector delay={26} />
        <AfterBox
          delay={36}
          icon={<Plug size={56} strokeWidth={1.8} />}
          label="Claude"
          accent
        />
        <McpConnector delay={44} />
        <AfterBox
          delay={54}
          icon={<FileText size={56} strokeWidth={1.8} />}
          label="Notion"
        />
      </div>
    </div>
  );
};

const AfterBox: React.FC<{
  delay: number;
  icon: React.ReactNode;
  label: string;
  accent?: boolean;
}> = ({ delay, icon, label, accent = false }) => {
  const { opacity, y } = useReveal(delay);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        flex: "0 0 280px",
        background: accent ? colors.ink : "#fff",
        color: accent ? "#fff" : colors.ink,
        border: `2px solid ${colors.ink}`,
        borderRadius: 20,
        boxShadow: `10px 10px 0 ${colors.ink}`,
        padding: "30px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        minHeight: 200,
        justifyContent: "center",
      }}
    >
      {icon}
      <div style={{ fontWeight: 800, fontSize: 36, letterSpacing: -0.4 }}>
        {label}
      </div>
    </div>
  );
};

const McpConnector: React.FC<{ delay: number }> = ({ delay }) => {
  const { opacity, y } = useReveal(delay);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        flex: "1 1 auto",
        color: colors.ink,
      }}
    >
      <svg width="160" height="28" viewBox="0 0 160 28" {...cableProps}>
        <line x1="0" y1="14" x2="60" y2="14" strokeWidth="2.2" />
        <line x1="100" y1="14" x2="160" y2="14" strokeWidth="2.2" />
      </svg>
      <span
        style={{
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 0.6,
          padding: "6px 16px",
          border: `2px solid ${colors.ink}`,
          borderRadius: 999,
          background: "#fff",
        }}
      >
        MCP
      </span>
    </div>
  );
};

/* ---------- Shared FadeUp ---------- */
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
