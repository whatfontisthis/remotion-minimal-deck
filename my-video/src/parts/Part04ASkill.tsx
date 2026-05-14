import React from "react";
import { Sequence } from "remotion";
import {
  Archive,
  FileText,
  Files,
  FolderOpen,
  Inbox,
  Sparkles,
} from "lucide-react";
import { BaseSlide } from "../theme/BaseSlide";
import {
  CodeBlock,
  Eyebrow,
  Heading,
  Lede,
  Underline,
  useReveal,
} from "../theme/primitives";
import { colors } from "../theme/tokens";

const FPS = 30;
const sec = (s: number) => Math.round(s * FPS);

export const Part04ASkill: React.FC = () => {
  return (
    <>
      {/* Scene 1: Title (0 - 8s) */}
      <Sequence from={0} durationInFrames={sec(8.0)} name="Title">
        <BaseSlide partIndex={4} totalParts={6} partLabel="PART 03 · SKILL">
          <TitleScene />
        </BaseSlide>
      </Sequence>

      {/* Scene 2: Cabinet analogy (8 - 21.55s) */}
      <Sequence from={sec(8.0)} durationInFrames={sec(13.55)} name="Cabinet">
        <BaseSlide partIndex={4} totalParts={6} partLabel="PART 03 · SKILL">
          <CabinetScene />
        </BaseSlide>
      </Sequence>

      {/* Scene 3: File structure (21.55 - 60.55s) */}
      <Sequence from={sec(21.55)} durationInFrames={sec(39.0)} name="Structure">
        <BaseSlide partIndex={4} totalParts={6} partLabel="PART 03 · SKILL">
          <StructureScene />
        </BaseSlide>
      </Sequence>

    </>
  );
};

/* ---------- Scene 1: Title (0 - 8s) ---------- */
const TitleScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>
        PART 03 · <span style={{ fontSize: 38, color: "#C75000", letterSpacing: 2 }}>SKILL</span>
      </Eyebrow>
      <Heading delay={8}>
        스킬은 <Underline>작업 매뉴얼</Underline>.
      </Heading>
      <Lede delay={22} maxWidth={1320}>
        반복되는 업무 절차를 한 묶음으로 정리해두고,
        <br />
        필요할 때마다 클로드가 알아서 꺼내 씁니다.
      </Lede>
      <FadeUp delay={36}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            border: `2px solid ${colors.ink}`,
            background: "#fff",
            borderRadius: 14,
            padding: "16px 24px",
            boxShadow: `8px 8px 0 ${colors.ink}`,
            fontWeight: 700,
            fontSize: 26,
          }}
        >
          <Sparkles size={32} strokeWidth={1.8} />
          SKILL
        </div>
      </FadeUp>
    </div>
  );
};

/* ---------- Scene 2: Cabinet analogy (8 - 32s) ---------- */
// Scene starts at local 8s.
// Reveal drawers shortly after entry, transition text near absolute 22s.
const DRAWERS: Array<{ label: string; sub: string; Icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }> = [
  { label: "절차서", sub: "이런 일은 이렇게", Icon: FileText },
  { label: "양식", sub: "표준 템플릿", Icon: Files },
  { label: "참고자료", sub: "근거 · 가이드", Icon: Archive },
  { label: "예시", sub: "지난번 결과물", Icon: Inbox },
];

const CabinetScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>ANALOGY · 캐비닛</Eyebrow>
      <div
        style={{
          fontSize: 64,
          fontWeight: 800,
          letterSpacing: -1,
          lineHeight: 1.05,
          marginBottom: 28,
        }}
      >
        <FadeUp delay={8}>
          흩어진 노하우를 <Underline>한 묶음</Underline>으로.
        </FadeUp>
      </div>

      <Lede delay={16} maxWidth={1320}>
        절차서 · 양식 · 참고자료까지 라벨 붙여 넣어둔 캐비닛.
      </Lede>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 22,
          marginTop: 8,
          marginBottom: 32,
        }}
      >
        {DRAWERS.map((d, i) => (
          <Drawer
            key={d.label}
            label={d.label}
            sub={d.sub}
            Icon={d.Icon}
            delay={sec(10 - 8) + i * 12}
          />
        ))}
      </div>

      {/* Transition line near absolute ~22s (local 8.55s) */}
      <FadeUp delay={sec(8.55)}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            border: `2px solid ${colors.ink}`,
            background: colors.ink,
            color: "#fff",
            borderRadius: 999,
            padding: "16px 28px",
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: 0.2,
            boxShadow: `8px 8px 0 ${colors.ink}`,
          }}
        >
          <FolderOpen size={28} strokeWidth={1.8} />
          필요할 때, 클로드가 알아서 꺼내 씁니다.
        </div>
      </FadeUp>
    </div>
  );
};

const Drawer: React.FC<{
  label: string;
  sub: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  delay: number;
}> = ({ label, sub, Icon, delay }) => {
  const { opacity, y } = useReveal(delay, 18);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        background: "#fff",
        border: `2px solid ${colors.ink}`,
        borderRadius: 16,
        boxShadow: `10px 10px 0 ${colors.ink}`,
        padding: "26px 24px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        minHeight: 220,
      }}
    >
      {/* drawer handle */}
      <div
        style={{
          alignSelf: "center",
          width: 64,
          height: 8,
          background: colors.ink,
          borderRadius: 4,
          marginBottom: 6,
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <Icon size={42} strokeWidth={1.8} />
        <div
          style={{
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 2,
            color: colors.muted,
          }}
        >
          LABEL
        </div>
      </div>
      <div
        style={{
          fontSize: 38,
          fontWeight: 800,
          letterSpacing: -0.4,
          lineHeight: 1.05,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 20,
          color: colors.ink2,
          lineHeight: 1.4,
        }}
      >
        {sub}
      </div>
    </div>
  );
};

/* ---------- Scene 3: File structure (32 - 70s) ---------- */
// Scene starts at local 32s.
// Tree reveal ~ absolute 34s (local 2s).
// SKILL.md reveal ~ absolute 55s (local 23s).
const StructureScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>STRUCTURE · 폴더와 마크다운</Eyebrow>
      <div
        style={{
          fontSize: 60,
          fontWeight: 800,
          letterSpacing: -1,
          lineHeight: 1.05,
          marginBottom: 28,
        }}
      >
        <FadeUp delay={6}>
          폴더 하나에 <Underline>SKILL.md</Underline> 한 장.
        </FadeUp>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: 36,
          alignItems: "start",
        }}
      >
        {/* Left: directory tree appears at global 5:50 = scene local 0s */}
        <FadeUp delay={0}>
          <CodeBlock path="my-project/" language="tree" delay={0}>
            <span style={{ color: colors.muted }}>my-project/</span>
            {"\n"}└─ .claude/
            {"\n"}{"   "}└─ <span style={{ fontWeight: 800 }}>skills/</span>
            {"\n"}{"      "}├─ ktx-booking/
            {"\n"}{"      "}│{"  "}└─ <span style={{ fontWeight: 800 }}>SKILL.md</span>
            {"\n"}{"      "}└─ meeting-summary/
            {"\n"}{"         "}└─ <span style={{ fontWeight: 800 }}>SKILL.md</span>
          </CodeBlock>

          <div
            style={{
              marginTop: 22,
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
              fontSize: 22,
              lineHeight: 1.5,
              color: colors.ink2,
            }}
          >
            <span
              style={{
                fontWeight: 800,
                color: colors.ink,
                whiteSpace: "nowrap",
              }}
            >
              폴더 이름 = 스킬 이름
            </span>
            <span style={{ color: colors.muted }}>
              · 한 스킬당 폴더 하나
            </span>
          </div>
        </FadeUp>

        {/* Right: SKILL.md preview (reveal near absolute 55s = local 23s) */}
        <FadeUp delay={sec(55 - 32)}>
          <CodeBlock path="ktx-booking/SKILL.md" language="md" delay={0}>
            <span style={{ fontWeight: 800 }}># KTX 예약</span>
            {"\n\n"}
            <span style={{ color: colors.muted }}>이런 일이 들어오면:</span>
            {"\n"}- 날짜·출발지·도착지를 묻는다
            {"\n"}- 가능한 시간대 <span style={{ fontWeight: 800 }}>3개</span>를 제안한다
            {"\n"}- 선택을 받아 예약 양식을 채운다
          </CodeBlock>
        </FadeUp>
      </div>
    </div>
  );
};

/* ---------- Scene 4: Closing (70 - 83.499s) ---------- */
// Scene starts at local 70s.
// Supporting files line: local ~0s.
// Final big beat near absolute 80s = local 10s.
const ClosingScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>EXTRAS</Eyebrow>

      <FadeUp delay={6}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            border: `2px solid ${colors.ink}`,
            background: "#fff",
            borderRadius: 18,
            boxShadow: `10px 10px 0 ${colors.ink}`,
            padding: "26px 32px",
            marginBottom: 56,
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            <FileText size={44} strokeWidth={1.8} />
            <Files size={44} strokeWidth={1.8} />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: -0.4,
              }}
            >
              같은 폴더에 양식 · 예시도 함께.
            </div>
            <div
              style={{
                fontSize: 22,
                color: colors.ink2,
                lineHeight: 1.45,
              }}
            >
              클로드 코드가 함께 참고합니다.
            </div>
          </div>
        </div>
      </FadeUp>

      {/* Final beat — near absolute 80s = local 10s */}
      <div
        style={{
          fontSize: 110,
          fontWeight: 800,
          letterSpacing: -2.2,
          lineHeight: 1.02,
        }}
      >
        <FadeUp delay={sec(80 - 70)}>
          이 모든 건<br />
          <Underline>AI에게 부탁</Underline>하면 됩니다.
        </FadeUp>
      </div>
    </div>
  );
};

/* ---------- Shared FadeUp helper (mirrors Part01/Part02 pattern) ---------- */
const FadeUp: React.FC<{ delay?: number; children: React.ReactNode }> = ({
  delay = 0,
  children,
}) => {
  const { opacity, y } = useReveal(delay, 18);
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
