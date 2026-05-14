import React from "react";
import { Sequence } from "remotion";
import { FileText, FolderOpen, RefreshCw } from "lucide-react";
import { BaseSlide } from "../theme/BaseSlide";
import {
  Card,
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

export const Part02ClaudeMd: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={sec(13.0)} name="Title">
        <BaseSlide partIndex={2} totalParts={6} partLabel="PART 02 · CLAUDE.md">
          <TitleScene />
        </BaseSlide>
      </Sequence>

      <Sequence from={sec(13.0)} durationInFrames={sec(28.36)} name="HowTo">
        <BaseSlide partIndex={2} totalParts={6} partLabel="PART 02 · CLAUDE.md">
          <HowToScene />
        </BaseSlide>
      </Sequence>

      <Sequence from={sec(41.36)} durationInFrames={sec(36.0)} name="Example">
        <BaseSlide partIndex={2} totalParts={6} partLabel="PART 02 · CLAUDE.md">
          <ExampleScene />
        </BaseSlide>
      </Sequence>

      <Sequence from={sec(77.36)} durationInFrames={sec(5.2)} name="Outcome">
        <BaseSlide partIndex={2} totalParts={6} partLabel="PART 02 · CLAUDE.md">
          <OutcomeScene />
        </BaseSlide>
      </Sequence>
    </>
  );
};

/* ---------- Scene 1: Title (0 - 13s) ---------- */
const TitleScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>
        01 · <span style={{ fontSize: 38, color: "#C75000", letterSpacing: 2 }}>CLAUDE.md</span>
      </Eyebrow>
      <Heading delay={8}>
        프로젝트의 <Underline>기억</Underline>을<br />
        적어두는 곳.
      </Heading>
      <Lede delay={22} maxWidth={1320}>
        신입사원의 책상에 놓인 <Underline>온보딩 매뉴얼</Underline> 한 장.
        <br />
        먼저 읽고 일을 시작하는, 바로 그 역할입니다.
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
          <FileText size={32} strokeWidth={1.8} />
          CLAUDE.md
        </div>
      </FadeUp>
    </div>
  );
};

/* ---------- Scene 2: How-to (13s - 34s) ---------- */
const HowToScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>HOW · 방법은 간단합니다</Eyebrow>
      <Heading delay={8} size="lg">
        폴더 안에 <Underline>한 장</Underline>이면 끝.
      </Heading>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: 40,
          alignItems: "stretch",
          marginTop: 24,
        }}
      >
        <FadeUp delay={22}>
          <CodeBlock path="my-project/" language="tree" delay={0}>
            <span style={{ color: colors.muted }}>my-project/</span>
            {"\n"}├─ src/
            {"\n"}├─ data/
            {"\n"}├─ README.md
            {"\n"}<span style={{ fontWeight: 800 }}>└─ CLAUDE.md</span>
            <span style={{ color: colors.muted }}>{"   ← 이 파일 한 장"}</span>
          </CodeBlock>
        </FadeUp>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            justifyContent: "center",
          }}
        >
          <FadeUp delay={40}>
            <NoteRow
              icon={<FolderOpen size={40} strokeWidth={1.8} />}
              title="폴더에서 실행하면"
              body="claude code가 이 폴더에서 켜질 때"
            />
          </FadeUp>
          <FadeUp delay={56}>
            <NoteRow
              icon={<FileText size={40} strokeWidth={1.8} />}
              title="자동으로 먼저 읽힘"
              body="CLAUDE.md 한 장을 가장 먼저 읽습니다"
            />
          </FadeUp>
          <FadeUp delay={72}>
            <NoteRow
              icon={<RefreshCw size={40} strokeWidth={1.8} />}
              title="새 대화마다 반복 X"
              body="매번 설명하지 않아도 됩니다"
            />
          </FadeUp>
        </div>
      </div>
    </div>
  );
};

const NoteRow: React.FC<{
  icon: React.ReactNode;
  title: string;
  body: string;
}> = ({ icon, title, body }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 22,
        padding: "20px 24px",
        border: `2px solid ${colors.ink}`,
        background: "#fff",
        borderRadius: 16,
        boxShadow: `8px 8px 0 ${colors.ink}`,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.4 }}>
          {title}
        </div>
        <div style={{ fontSize: 22, color: colors.ink2, lineHeight: 1.45 }}>
          {body}
        </div>
      </div>
    </div>
  );
};

/* ---------- Scene 3: Example (34s - 72s) ---------- */
// Scene starts at local 34s. Rule reveal times in narration are absolute:
// 톤(~42s), 문장(~46s), 글꼴(~52s), 강조(~57s), 외래어(~62s), 이모지(~67s)
// Subtract 34s scene start, multiply by 30fps for delays.
const EXAMPLE_RULES: Array<{ label: string; value: React.ReactNode; delayFrames: number }> = [
  { label: "톤", value: "정중체", delayFrames: sec(42 - 34) },
  { label: "문장", value: "짧게", delayFrames: sec(46 - 34) },
  { label: "본문 글꼴", value: "맑은 고딕", delayFrames: sec(52 - 34) },
  { label: "강조", value: "굵게만", delayFrames: sec(57 - 34) },
  { label: "외래어", value: "국립국어원 기준", delayFrames: sec(62 - 34) },
  { label: "이모지 · 느낌표", value: "금지", delayFrames: sec(67 - 34) },
];

const ExampleScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>EXAMPLE · 주간 보고서 폴더</Eyebrow>
      <div
        style={{
          fontSize: 72,
          fontWeight: 800,
          letterSpacing: -1.2,
          lineHeight: 1.0,
          marginBottom: 36,
        }}
      >
        <FadeUp delay={8}>
          이 폴더의 <Underline>약속</Underline>을 적어둡니다.
        </FadeUp>
      </div>

      <FadeUp delay={20}>
        <div
          style={{
            background: "#fff",
            border: `2px solid ${colors.ink}`,
            borderRadius: 18,
            boxShadow: `14px 14px 0 ${colors.ink}`,
            overflow: "hidden",
            fontFamily:
              "'D2Coding','JetBrains Mono','Fira Code',ui-monospace,monospace",
          }}
        >
          <div
            style={{
              background: colors.ink,
              color: "#fff",
              padding: "14px 28px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 20,
              letterSpacing: 0.6,
            }}
          >
            <span style={{ opacity: 0.9 }}>weekly-report/CLAUDE.md</span>
            <span style={{ opacity: 0.6, fontSize: 16, letterSpacing: 1.6 }}>
              MD
            </span>
          </div>
          <div style={{ padding: "32px 40px 36px", color: colors.ink }}>
            <FadeUp delay={4}>
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  letterSpacing: -0.4,
                  marginBottom: 24,
                }}
              >
                # 우리팀 주간 보고서
              </div>
            </FadeUp>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {EXAMPLE_RULES.map((r, i) => (
                <RuleLine
                  key={i}
                  label={r.label}
                  value={r.value}
                  delay={r.delayFrames}
                />
              ))}
            </div>
          </div>
        </div>
      </FadeUp>
    </div>
  );
};

const RuleLine: React.FC<{
  label: string;
  value: React.ReactNode;
  delay: number;
}> = ({ label, value, delay }) => {
  const { opacity, y } = useReveal(delay, 12);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "flex",
        alignItems: "baseline",
        gap: 18,
        fontSize: 30,
        lineHeight: 1.4,
      }}
    >
      <span style={{ color: colors.muted, fontWeight: 700, minWidth: 28 }}>
        -
      </span>
      <span style={{ fontWeight: 700, minWidth: 240 }}>{label}:</span>
      <span style={{ color: colors.ink2 }}>{value}</span>
    </div>
  );
};

/* ---------- Scene 4: Outcome (72s - 82.56s) ---------- */
const OutcomeScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>RESULT</Eyebrow>
      <div
        style={{
          fontSize: 120,
          fontWeight: 800,
          letterSpacing: -2.4,
          lineHeight: 1.02,
          marginBottom: 56,
        }}
      >
        <FadeUp delay={8}>
          AI가 신입에서<br />
          <Underline>경력직</Underline>이 되는 것.
        </FadeUp>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
        }}
      >
        <Card
          delay={22}
          num="BEFORE"
          title="신입"
          description="매 대화마다 톤·양식을 다시 설명해야 합니다."
        />
        <Card
          delay={38}
          num="AFTER"
          title="경력직"
          description="한 장만 적어두면 다음부터 알아서 따릅니다."
          accent
        />
      </div>
    </div>
  );
};

/* ---------- Shared FadeUp helper (mirrors Part01Intro pattern) ---------- */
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
