import React from "react";
import { Sequence, useCurrentFrame, interpolate } from "remotion";
import {
  Scale,
  PenTool,
  Code2,
  User,
  Workflow,
  FolderTree,
  FileText,
  Search,
  PenSquare,
  CheckCircle2,
  AtSign,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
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

const LABEL = "PART 02 · SUBAGENT";

export const Part03Subagent: React.FC = () => {
  // Scene durations (seconds) — must sum to 213.248s
  // 6.5 + 23.5 + 30 + 55 + 60 + 38.248 = 213.248
  const d1 = sec(6.5);
  const d2 = sec(28.3);
  const d3 = sec(30);
  const d4 = sec(43.0);
  const d5 = sec(60);
  // Final scene takes the remainder so frames sum exactly.
  const total = sec(213.248);
  const d6 = total - (d1 + d2 + d3 + d4 + d5);

  return (
    <>
      <Sequence from={0} durationInFrames={d1} name="Title">
        <BaseSlide partIndex={3} totalParts={6} partLabel={LABEL}>
          <TitleScene />
        </BaseSlide>
      </Sequence>

      <Sequence from={d1} durationInFrames={d2} name="Specialists">
        <BaseSlide partIndex={3} totalParts={6} partLabel={LABEL}>
          <SpecialistsScene />
        </BaseSlide>
      </Sequence>

      <Sequence from={d1 + d2} durationInFrames={d3} name="ManagerDelegation">
        <BaseSlide partIndex={3} totalParts={6} partLabel={LABEL}>
          <ManagerScene />
        </BaseSlide>
      </Sequence>

      <Sequence
        from={d1 + d2 + d3}
        durationInFrames={d4}
        name="HowToCreate"
      >
        <BaseSlide partIndex={3} totalParts={6} partLabel={LABEL}>
          <HowToCreateScene />
        </BaseSlide>
      </Sequence>

      <Sequence
        from={d1 + d2 + d3 + d4}
        durationInFrames={d5}
        name="ExampleWorkflow"
      >
        <BaseSlide partIndex={3} totalParts={6} partLabel={LABEL}>
          <ExampleWorkflowScene />
        </BaseSlide>
      </Sequence>

      <Sequence
        from={d1 + d2 + d3 + d4 + d5}
        durationInFrames={d6}
        name="MentionAndPrinciple"
      >
        <BaseSlide partIndex={3} totalParts={6} partLabel={LABEL}>
          <MentionPrincipleScene />
        </BaseSlide>
      </Sequence>
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Small shared helpers                                                */
/* ------------------------------------------------------------------ */

const FadeUp: React.FC<{
  delay?: number;
  children: React.ReactNode;
  distance?: number;
  duration?: number;
}> = ({ delay = 0, children, distance = 22, duration = 22 }) => {
  const { opacity, progress } = useReveal(delay, duration);
  const y = (1 - progress) * distance;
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

const FadeBlock: React.FC<{
  delay?: number;
  children: React.ReactNode;
  duration?: number;
  distance?: number;
  style?: React.CSSProperties;
}> = ({ delay = 0, children, duration = 22, distance = 22, style }) => {
  const { opacity, progress } = useReveal(delay, duration);
  const y = (1 - progress) * distance;
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 1 — Title (0 – 6.5s)                                          */
/* ------------------------------------------------------------------ */

const TitleScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={2}>
        두 번째 · <span style={{ fontSize: 38, color: "#C75000", letterSpacing: 2 }}>SUBAGENT</span>
      </Eyebrow>
      <Heading delay={8}>
        회사에 비유하면,<br />
        <Underline>전문가 팀</Underline>.
      </Heading>
      <Lede delay={22} maxWidth={1300}>
        특정 일만 잘하도록 따로 세팅해둔
        <br />
        전문 직원들을 두는 방법입니다.
      </Lede>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 2 — Specialists analogy (6.5 – 30s)                           */
/* ------------------------------------------------------------------ */

const SPECIALISTS = [
  {
    num: "01",
    title: "법무팀",
    desc: "법무 검토는 법무 전문가에게.",
    Icon: Scale,
  },
  {
    num: "02",
    title: "디자인팀",
    desc: "디자인은 디자인 전문가에게.",
    Icon: PenTool,
  },
  {
    num: "03",
    title: "시니어 개발자",
    desc: "코드 리뷰는 시니어 개발자에게.",
    Icon: Code2,
  },
];

const SpecialistsScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={0}>회사를 떠올려보세요</Eyebrow>
      <div
        style={{
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -1.6,
          lineHeight: 1.05,
          marginBottom: 56,
        }}
      >
        <FadeUp delay={6}>각자의 <Underline>전문 분야</Underline>가 있습니다.</FadeUp>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 28,
          marginBottom: 44,
        }}
      >
        {SPECIALISTS.map((s, i) => (
          <Card
            key={s.num}
            delay={20 + i * 14}
            num={s.num}
            title={s.title}
            description={s.desc}
            icon={<s.Icon size={64} strokeWidth={1.8} />}
          />
        ))}
      </div>
      <FadeBlock
        delay={sec(15.5)}
        style={{
          fontSize: 36,
          fontWeight: 700,
          color: colors.ink2,
          letterSpacing: -0.4,
          lineHeight: 1.4,
          textAlign: "center",
        }}
      >
        Subagent = 특정 일만 잘하는 <Underline>전문 직원</Underline>.
      </FadeBlock>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 3 — Manager / delegation (30 – 60s)                           */
/* ------------------------------------------------------------------ */

const ManagerScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={0}>메인 에이전트의 역할</Eyebrow>
      <div
        style={{
          fontSize: 100,
          fontWeight: 800,
          letterSpacing: -2,
          lineHeight: 1.02,
          marginBottom: 56,
        }}
      >
        <FadeUp delay={6}>
          메인 에이전트는<br />
          <Underline>매니저</Underline>입니다.
        </FadeUp>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 36,
          marginBottom: 36,
        }}
      >
        {/* Main agent node */}
        <FadeBlock delay={sec(4)}>
          <ManagerNode
            label="메인 에이전트"
            sublabel="MAIN"
            Icon={User}
            primary
          />
        </FadeBlock>

        <FadeBlock delay={sec(6.5)}>
          <ArrowRight size={56} strokeWidth={1.8} color={colors.ink} />
        </FadeBlock>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <FadeBlock delay={sec(7.5)}>
            <SubagentChip label="서브에이전트 A" Icon={Workflow} />
          </FadeBlock>
          <FadeBlock delay={sec(9.0)}>
            <SubagentChip label="서브에이전트 B" Icon={Workflow} />
          </FadeBlock>
          <FadeBlock delay={sec(10.5)}>
            <SubagentChip label="서브에이전트 C" Icon={Workflow} />
          </FadeBlock>
        </div>
      </div>

      <FadeBlock
        delay={sec(13)}
        style={{
          fontSize: 30,
          color: colors.ink2,
          fontWeight: 500,
          lineHeight: 1.5,
          maxWidth: 1400,
        }}
      >
        메인이 판단합니다 — <b>“이건 다른 에이전트가 낫겠다.”</b>
        <br />
        넘기면, 서브에이전트가 받아 처리합니다.
      </FadeBlock>
    </div>
  );
};

const ManagerNode: React.FC<{
  label: string;
  sublabel: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  primary?: boolean;
}> = ({ label, sublabel, Icon, primary = false }) => {
  return (
    <div
      style={{
        background: primary ? colors.ink : "#fff",
        color: primary ? "#fff" : colors.ink,
        border: `2px solid ${colors.ink}`,
        borderRadius: 22,
        padding: "30px 38px",
        boxShadow: `12px 12px 0 ${colors.ink}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        minWidth: 280,
      }}
    >
      <Icon size={64} strokeWidth={1.8} />
      <div
        style={{
          fontSize: 32,
          fontWeight: 800,
          letterSpacing: -0.4,
          marginTop: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 16,
          letterSpacing: 4,
          opacity: 0.7,
          fontWeight: 700,
        }}
      >
        {sublabel}
      </div>
    </div>
  );
};

const SubagentChip: React.FC<{
  label: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}> = ({ label, Icon }) => {
  return (
    <div
      style={{
        background: "#fff",
        border: `2px solid ${colors.ink}`,
        borderRadius: 18,
        padding: "20px 28px",
        boxShadow: `8px 8px 0 ${colors.ink}`,
        display: "flex",
        alignItems: "center",
        gap: 16,
        minWidth: 380,
      }}
    >
      <Icon size={38} strokeWidth={1.8} />
      <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.3 }}>
        {label}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 4 — How to create (60 – 115s)                                 */
/* ------------------------------------------------------------------ */

const HowToCreateScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={0}>만드는 법</Eyebrow>
      <div
        style={{
          fontSize: 78,
          fontWeight: 800,
          letterSpacing: -1.4,
          lineHeight: 1.05,
          marginBottom: 44,
        }}
      >
        <FadeUp delay={6}>
          마크다운 파일 한 개. <Underline>위치만 정해져 있습니다.</Underline>
        </FadeUp>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: 44,
          alignItems: "start",
        }}
      >
        <FadeBlock delay={sec(5.0)}>
          <CodeBlock path="my-project/" language="tree" delay={0}>
{`my-project/
├── .claude/
│   └── agents/
│       ├── researcher.md
│       ├── writer.md
│       └── reviewer.md
└── CLAUDE.md`}
          </CodeBlock>
        </FadeBlock>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <FadeBlock delay={sec(20)}>
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 2.4,
                textTransform: "uppercase",
                color: colors.muted,
                marginBottom: 6,
              }}
            >
              파일 안에 적는 것
            </div>
          </FadeBlock>

          <NumberedItem
            num="01"
            title="누구인지"
            desc="이 에이전트의 정체성·전문 분야."
            delay={sec(23)}
          />
          <NumberedItem
            num="02"
            title="언제 부를지"
            desc="메인이 자동으로 호출할 조건."
            delay={sec(27)}
          />
          <NumberedItem
            num="03"
            title="어떤 도구만 쓸지"
            desc="사용 가능한 툴의 범위 제한."
            delay={sec(31)}
          />

          <FadeBlock
            delay={sec(42)}
            style={{
              marginTop: 16,
              fontSize: 24,
              color: colors.muted,
              fontWeight: 600,
              letterSpacing: 0.3,
            }}
          >
            * 이 파일은 AI에게 작성을 맡길 수 있습니다.
          </FadeBlock>
        </div>
      </div>
    </div>
  );
};

const NumberedItem: React.FC<{
  num: string;
  title: string;
  desc: string;
  delay: number;
}> = ({ num, title, desc, delay }) => {
  return (
    <FadeBlock delay={delay}>
      <div
        style={{
          background: "#fff",
          border: `2px solid ${colors.ink}`,
          borderRadius: 16,
          padding: "20px 26px",
          boxShadow: `8px 8px 0 ${colors.ink}`,
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 3,
            color: colors.ink,
            fontVariantNumeric: "tabular-nums",
            minWidth: 48,
          }}
        >
          {num}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: -0.4,
              lineHeight: 1.1,
              marginBottom: 4,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 22,
              color: colors.ink2,
              fontWeight: 500,
              lineHeight: 1.4,
            }}
          >
            {desc}
          </div>
        </div>
      </div>
    </FadeBlock>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 5 — Example workflow (115 – 175s)                             */
/* ------------------------------------------------------------------ */

const AgentDirectoryOverlay: React.FC<{ hideAfterSec: number }> = ({ hideAfterSec }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 12, hideAfterSec * FPS - 12, hideAfterSec * FPS],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return (
    <div
      style={{
        position: "absolute",
        top: "62%",
        left: "30%",
        transform: `translate(-50%, -50%)`,
        opacity,
        background: "#fff",
        border: `2px solid ${colors.ink}`,
        borderRadius: 14,
        boxShadow: `8px 8px 0 ${colors.ink}`,
        overflow: "hidden",
        fontFamily: "'D2Coding','JetBrains Mono','Fira Code',ui-monospace,monospace",
        fontSize: 28,
        minWidth: 480,
      }}
    >
      <div
        style={{
          background: colors.ink,
          color: "#fff",
          padding: "14px 28px",
          fontSize: 22,
          letterSpacing: 0.6,
        }}
      >
        .claude/agents/
      </div>
      <div style={{ padding: "22px 32px", color: colors.ink, lineHeight: 1.8 }}>
        <div>.claude/</div>
        <div>└── agents/</div>
        <div>{"    "}├── researcher.md</div>
        <div>{"    "}├── writer.md</div>
        <div>{"    "}└── reviewer.md</div>
      </div>
    </div>
  );
};

const ExampleWorkflowScene: React.FC = () => {
  return (
    <div style={{ position: "relative" }}>
      <AgentDirectoryOverlay hideAfterSec={15.0} />
      <Eyebrow delay={0}>예시 워크플로우</Eyebrow>
      <div
        style={{
          fontSize: 70,
          fontWeight: 800,
          letterSpacing: -1.2,
          lineHeight: 1.05,
          marginBottom: 36,
        }}
      >
        <FadeUp delay={6}>
          단 한 문장의 부탁. <Underline>세 명의 협업</Underline>.
        </FadeUp>
      </div>

      {/* Prompt bubble */}
      <FadeBlock delay={sec(15.0)}>
        <div
          style={{
            background: "#fff",
            border: `2px solid ${colors.ink}`,
            borderRadius: 18,
            padding: "22px 30px",
            boxShadow: `10px 10px 0 ${colors.ink}`,
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 40,
            maxWidth: 1400,
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 3,
              color: colors.muted,
              minWidth: 64,
            }}
          >
            YOU
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              color: colors.ink,
              lineHeight: 1.4,
            }}
          >
            “AI 시대 채용 트렌드로 리포트 한 편 작성해 주세요.”
          </div>
        </div>
      </FadeBlock>

      {/* Flow */}
      <div
        style={{
          display: "flex",
          alignItems: "stretch",
          gap: 14,
          marginBottom: 32,
        }}
      >
        <FlowStage
          delay={sec(29.0)}
          num="01"
          label="리서치"
          sub="자료 조사"
          Icon={Search}
        />
        <FlowArrow delay={sec(29.0)} />
        <FlowStage
          delay={sec(34.0)}
          num="02"
          label="글쓰기"
          sub="초안 작성"
          Icon={PenSquare}
        />
        <FlowArrow delay={sec(34.0)} />
        <FlowStage
          delay={sec(38.0)}
          num="03"
          label="검수"
          sub="톤·사실관계"
          Icon={CheckCircle2}
        />
        <FlowArrow delay={sec(46.0)} />
        <FlowStage
          delay={sec(46.0)}
          num="·"
          label="완성된 리포트"
          sub="MAIN 전달"
          Icon={FileText}
          primary
        />
      </div>

      <FadeBlock
        delay={sec(50)}
        style={{
          fontSize: 28,
          color: colors.ink2,
          fontWeight: 500,
          lineHeight: 1.5,
          maxWidth: 1400,
        }}
      >
        메인 에이전트가 차례로 위임 → 마지막에 결과만 들고 옵니다.
      </FadeBlock>
    </div>
  );
};

const FlowStage: React.FC<{
  delay: number;
  num: string;
  label: string;
  sub: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  primary?: boolean;
}> = ({ delay, num, label, sub, Icon, primary = false }) => {
  return (
    <FadeBlock delay={delay} style={{ flex: 1, minWidth: 0 }}>
      <div
        style={{
          background: primary ? colors.ink : "#fff",
          color: primary ? "#fff" : colors.ink,
          border: `2px solid ${colors.ink}`,
          borderRadius: 18,
          padding: "26px 22px",
          boxShadow: `10px 10px 0 ${colors.ink}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          height: "100%",
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 3,
            opacity: primary ? 0.85 : 0.7,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {num}
        </div>
        <Icon size={56} strokeWidth={1.8} />
        <div
          style={{
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: -0.4,
            lineHeight: 1.05,
            marginTop: 4,
            textAlign: "center",
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 500,
            opacity: primary ? 0.85 : 0.7,
            textAlign: "center",
          }}
        >
          {sub}
        </div>
      </div>
    </FadeBlock>
  );
};

const FlowArrow: React.FC<{ delay: number }> = ({ delay }) => {
  return (
    <FadeBlock
      delay={delay}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 56,
      }}
    >
      <ArrowRight size={48} strokeWidth={1.8} color={colors.ink} />
    </FadeBlock>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 6 — @ mention + principle (175 – 213.248s)                    */
/* ------------------------------------------------------------------ */

const MentionPrincipleScene: React.FC = () => {
  return (
    <div>
      <Eyebrow delay={0}>두 가지 마무리</Eyebrow>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 36,
          alignItems: "start",
          marginBottom: 56,
        }}
      >
        {/* Left: condition for auto call */}
        <FadeBlock delay={sec(4)}>
          <div
            style={{
              background: "#fff",
              border: `2px solid ${colors.ink}`,
              borderRadius: 20,
              padding: "30px 34px",
              boxShadow: `12px 12px 0 ${colors.ink}`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: 3,
                color: colors.muted,
                marginBottom: 14,
              }}
            >
              <FolderTree size={22} strokeWidth={1.8} />
              자동 호출
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                letterSpacing: -0.5,
                lineHeight: 1.2,
                marginBottom: 8,
              }}
            >
              “언제 부를지”가 명확해야
              <br />
              메인이 알아서 부릅니다.
            </div>
          </div>
        </FadeBlock>

        {/* Right: @ mention */}
        <FadeBlock delay={sec(9)}>
          <div
            style={{
              background: "#fff",
              border: `2px solid ${colors.ink}`,
              borderRadius: 20,
              padding: "30px 34px",
              boxShadow: `12px 12px 0 ${colors.ink}`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: 3,
                color: colors.muted,
                marginBottom: 14,
              }}
            >
              <AtSign size={22} strokeWidth={1.8} />
              직접 호출
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                letterSpacing: -0.5,
                lineHeight: 1.2,
                marginBottom: 14,
              }}
            >
              @ 기호로<br />특정 에이전트를 부릅니다.
            </div>
            <div
              style={{
                fontFamily:
                  "'D2Coding','JetBrains Mono','Fira Code',ui-monospace,monospace",
                fontSize: 24,
                background: colors.soft,
                border: `1.5px solid ${colors.rule}`,
                borderRadius: 10,
                padding: "12px 16px",
                color: colors.ink,
              }}
            >
              @리서처 자료 좀 모아줘.
            </div>
          </div>
        </FadeBlock>
      </div>

      {/* Final principle */}
      <FadeBlock delay={sec(24.0)}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 4,
            color: colors.muted,
            textTransform: "uppercase",
            marginBottom: 18,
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
          가장 중요한 원칙
        </div>
      </FadeBlock>
      <div
        style={{
          fontSize: 110,
          fontWeight: 800,
          letterSpacing: -2.2,
          lineHeight: 1.0,
          marginBottom: 28,
        }}
      >
        <FadeUp delay={sec(24.0)}>
          1명에게 <Underline>다 시키지 않는다.</Underline>
        </FadeUp>
      </div>
      <FadeBlock
        delay={sec(26)}
        style={{
          fontSize: 32,
          color: colors.ink2,
          fontWeight: 500,
          lineHeight: 1.45,
          maxWidth: 1400,
        }}
      >
        일을 작게 쪼개서, 각 전문가에게 따로 맡기는 것이 핵심입니다.
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginTop: 14,
            fontSize: 24,
            color: colors.muted,
            fontWeight: 600,
          }}
        >
          <ArrowDown size={20} strokeWidth={1.8} />
          AI도 머릿속이 복잡해지면 성능이 떨어집니다.
        </div>
      </FadeBlock>
    </div>
  );
};
