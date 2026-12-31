import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  readonly title: string;
  readonly subtitle: string;
  readonly accentFrom: string;
  readonly accentTo: string;
};

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const ease = Easing.bezier(0.16, 1, 0.3, 1);

const STAR_COUNT = 70;

const Stars: React.FC = () => {
  const frame = useCurrentFrame();
  const {height, width} = useVideoConfig();

  return (
    <>
      {new Array(STAR_COUNT).fill(true).map((_, i) => {
        const baseX = random(`x-${i}`) * width;
        const baseY = random(`y-${i}`) * height;
        const speed = 0.15 + random(`s-${i}`) * 0.55;
        const size = 1.5 + random(`z-${i}`) * 2.5;
        const y = (((baseY - frame * speed) % height) + height) % height;
        const twinkle = 0.25 + 0.6 * Math.abs(Math.sin(frame / 28 + random(`t-${i}`) * 6.28));
        const enter = interpolate(frame, [0, 45], [0, 1], clamp);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: baseX + Math.sin(frame / 90 + i) * 14,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: i % 4 === 0 ? "#c4b5fd" : "#a5f3fc",
              opacity: twinkle * enter * 0.8,
              boxShadow: `0 0 ${size * 4}px rgba(165, 243, 252, 0.8)`,
            }}
          />
        );
      })}
    </>
  );
};

const Backdrop: React.FC<{accentFrom: string; accentTo: string}> = ({
  accentFrom,
  accentTo,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 40], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#04050c"}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 45%, rgba(23, 30, 66, 0.9) 0%, rgba(6, 8, 20, 0.95) 55%, #03040a 100%)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 220 + Math.sin(frame / 70) * 90,
          top: 140 + Math.cos(frame / 85) * 70,
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentFrom}55 0%, ${accentFrom}18 40%, transparent 70%)`,
          filter: "blur(70px)",
          opacity: enter * 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 160 + Math.cos(frame / 65) * 100,
          bottom: 60 + Math.sin(frame / 80) * 80,
          width: 1000,
          height: 1000,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentTo}55 0%, ${accentTo}18 40%, transparent 70%)`,
          filter: "blur(80px)",
          opacity: enter * 0.85,
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)",
          backgroundSize: "84px 84px",
          backgroundPosition: `center ${-frame * 0.35}px`,
          maskImage:
            "radial-gradient(ellipse 62% 58% at 50% 50%, black 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 62% 58% at 50% 50%, black 0%, transparent 78%)",
          opacity: enter * 0.9,
        }}
      />

      <Stars />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.72) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const Emblem: React.FC<{accentFrom: string; accentTo: string}> = ({
  accentFrom,
  accentTo,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const appear = spring({
    frame: frame - 4,
    fps,
    config: {damping: 200, mass: 0.8, stiffness: 80},
  });
  const scale = interpolate(appear, [0, 1], [0.4, 1]);
  const opacity = interpolate(appear, [0, 1], [0, 1]);
  const spin = frame * 1.6;

  return (
    <div
      style={{
        position: "relative",
        width: 128,
        height: 128,
        marginBottom: 52,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: `conic-gradient(from ${spin}deg, ${accentFrom}, ${accentTo}, transparent 62%, ${accentFrom})`,
          WebkitMask:
            "radial-gradient(circle, transparent 0 56%, black 57% 60%, transparent 61%)",
          mask: "radial-gradient(circle, transparent 0 56%, black 57% 60%, transparent 61%)",
          filter: `drop-shadow(0 0 14px ${accentFrom}aa)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 30,
          borderRadius: "50%",
          border: "1px solid rgba(165, 243, 252, 0.28)",
          boxShadow: `inset 0 0 26px ${accentTo}44`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 14,
          height: 14,
          marginLeft: -7,
          marginTop: -7,
          borderRadius: "50%",
          background: "#f8fafc",
          boxShadow: `0 0 18px 4px ${accentFrom}, 0 0 46px 10px ${accentTo}88`,
          transform: `scale(${1 + Math.sin(frame / 16) * 0.12})`,
        }}
      />
    </div>
  );
};

const Title: React.FC<{title: string; accentFrom: string; accentTo: string}> = ({
  title,
  accentFrom,
  accentTo,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const chars = title.split("");
  const groupIn = interpolate(frame, [16, 78], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const floatY = Math.sin(frame / 34) * 5;
  const pulse = 1 + Math.sin(frame / 20) * 0.006;
  const shimmer = interpolate(frame, [55, 290], [0, 100], clamp);
  const glowPulse = 0.55 + 0.2 * Math.sin(frame / 18);

  let letterIndex = 0;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${(0.9 + groupIn * 0.1) * pulse})`,
        fontFamily:
          '"Segoe UI Variable Display", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
        fontWeight: 800,
        fontSize: 196,
        lineHeight: 1,
        letterSpacing: 0,
        whiteSpace: "pre",
      }}
    >
      {chars.map((char, i) => {
        if (char === " ") {
          return (
            <span key={i} style={{display: "inline-block", width: "0.34em"}} />
          );
        }
        const order = letterIndex++;
        const start = 18 + order * 4.2;
        const p = spring({
          frame: frame - start,
          fps,
          config: {damping: 200, mass: 0.85, stiffness: 78},
        });
        const y = interpolate(p, [0, 1], [110, 0]);
        const opacity = interpolate(p, [0, 1], [0, 1]);
        const blur = interpolate(p, [0, 1], [26, 0]);
        const rotateX = interpolate(p, [0, 1], [38, 0]);
        const isAi = order >= 5;

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              padding: "0 0.015em",
              opacity,
              transform: `translateY(${y}px) rotateX(${rotateX}deg)`,
              backgroundImage: `linear-gradient(100deg, #ffffff 0%, #e0f2fe 18%, ${accentFrom} 38%, ${accentTo} 56%, #ffffff 78%, #e0f2fe 100%)`,
              backgroundSize: "220% 100%",
              backgroundPosition: `${100 - shimmer}% center`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
              textShadow: "none",
              filter: `blur(${blur}px) drop-shadow(0 0 ${26 + glowPulse * 22}px ${isAi ? accentTo : accentFrom}88) drop-shadow(0 0 ${60 + glowPulse * 40}px ${accentTo}55)`,
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};

const Divider: React.FC<{accentFrom: string; accentTo: string}> = ({
  accentFrom,
  accentTo,
}) => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [72, 128], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const opacity = interpolate(frame, [72, 96], [0, 1], clamp);
  const sweep = interpolate(frame, [100, 170], [-1, 2], clamp);

  return (
    <div
      style={{
        position: "relative",
        width: 640 * grow,
        height: 2,
        marginTop: 44,
        opacity,
        background: `linear-gradient(90deg, transparent 0%, ${accentFrom} 30%, ${accentTo} 70%, transparent 100%)`,
        boxShadow: `0 0 18px ${accentFrom}99`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${sweep * 100}%`,
          width: "22%",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)",
          filter: "blur(1px)",
        }}
      />
    </div>
  );
};

const Subtitle: React.FC<{subtitle: string}> = ({subtitle}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [112, 152], [0, 1], clamp);
  const y = interpolate(frame, [112, 156], [26, 0], {
    ...clamp,
    easing: ease,
  });
  const tracking = interpolate(frame, [112, 180], [0.6, 0.44], {
    ...clamp,
    easing: ease,
  });

  return (
    <div
      style={{
        marginTop: 40,
        opacity,
        transform: `translateY(${y}px)`,
        fontFamily:
          '"Segoe UI Variable Text", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
        fontSize: 31,
        fontWeight: 500,
        letterSpacing: `${tracking}em`,
        paddingLeft: `${tracking}em`,
        textTransform: "uppercase",
        color: "#9fb0c9",
        textAlign: "center",
        textShadow: "0 0 24px rgba(103, 232, 249, 0.25)",
      }}
    >
      {subtitle}
    </div>
  );
};

export const EvrenAIPromo: React.FC<Props> = ({
  title,
  subtitle,
  accentFrom,
  accentTo,
}) => {
  const frame = useCurrentFrame();

  const fadeFromBlack = interpolate(frame, [0, 18], [1, 0], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: "#04050c"}}>
      <Backdrop accentFrom={accentFrom} accentTo={accentTo} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Emblem accentFrom={accentFrom} accentTo={accentTo} />
        <Title title={title} accentFrom={accentFrom} accentTo={accentTo} />
        <Divider accentFrom={accentFrom} accentTo={accentTo} />
        <Subtitle subtitle={subtitle} />
      </AbsoluteFill>

      <AbsoluteFill
        style={{backgroundColor: "#000000", opacity: fadeFromBlack}}
      />
    </AbsoluteFill>
  );
};
