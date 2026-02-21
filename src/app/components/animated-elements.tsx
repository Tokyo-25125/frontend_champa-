import {
  motion,
  useInView,
  useScroll,
  useSpring,
  AnimatePresence,
} from "motion/react";
import { useRef, useEffect, useState, useCallback } from "react";

// ─── Animated Words (slide-up reveal per word) ────────────────────────────
interface AnimatedWordsProps {
  text: string;
  className?: string;
  delay?: number;
  inView?: boolean; // if true, uses whileInView; if false, animates on mount
}

export function AnimatedWords({
  text,
  className = "",
  delay = 0,
  inView = false,
}: AnimatedWordsProps) {
  const words = text.split(" ");
  const ref = useRef(null);
  const isVisible = useInView(ref, { once: true, margin: "-50px" });

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden leading-[1.15]"
          style={{ verticalAlign: "bottom" }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            animate={
              inView
                ? isVisible
                  ? { y: 0, opacity: 1 }
                  : { y: "105%", opacity: 0 }
                : { y: 0, opacity: 1 }
            }
            {...(!inView && {
              initial: { y: "105%", opacity: 0 },
              animate: { y: 0, opacity: 1 },
            })}
            transition={{
              delay: delay + i * 0.07,
              duration: 0.65,
              ease: [0.33, 1, 0.68, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// ─── Morphing Text (cycles through words with blur-fade) ──────────────────
interface MorphingTextProps {
  words: string[];
  className?: string;
  interval?: number;
}

export function MorphingText({
  words,
  className = "",
  interval = 2800,
}: MorphingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={`relative inline-block ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 16, opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -16, opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.45, ease: [0.33, 1, 0.68, 1] }}
          className="inline-block"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// ─── Glow Orb (animated floating gradient blob) ───────────────────────────
interface GlowOrbProps {
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  duration?: number;
}

export function GlowOrb({
  className = "",
  style,
  delay = 0,
  duration = 12,
}: GlowOrbProps) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      style={style}
      animate={{
        x: [0, 40, -25, 15, 0],
        y: [0, -55, 25, -35, 0],
        scale: [1, 1.12, 0.92, 1.05, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
        times: [0, 0.25, 0.5, 0.75, 1],
      }}
    />
  );
}

// ─── Scroll Progress Bar ───────────────────────────────────────────────────
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-foreground origin-left z-[200] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

// ─── Animated Gradient Text (shimmer effect) ──────────────────────────────
interface AnimatedGradientTextProps {
  children: React.ReactNode;
  className?: string;
  fromColor?: string;
  toColor?: string;
}

export function AnimatedGradientText({
  children,
  className = "",
  fromColor = "#ffffff",
  toColor = "rgba(255,255,255,0.45)",
}: AnimatedGradientTextProps) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${fromColor} 0%, ${toColor} 40%, ${fromColor} 60%, ${toColor} 100%)`,
        backgroundSize: "300% 100%",
        animation: "shimmer-gradient 4s ease-in-out infinite",
      }}
    >
      {children}
    </span>
  );
}

// ─── Fade-in with slide-up (for sections/paragraphs) ─────────────────────
interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
}

export function FadeUp({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  once = true,
}: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Stagger container ─────────────────────────────────────────────────────
interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerDelay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

// ─── Animated Counter ──────────────────────────────────────────────────────
interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2200,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

// ─── Infinite Marquee ──────────────────────────────────────────────────────
interface MarqueeProps {
  items: React.ReactNode[];
  speed?: number; // seconds for one full loop
  direction?: "left" | "right";
  className?: string;
}

export function Marquee({
  items,
  speed = 30,
  direction = "left",
  className = "",
}: MarqueeProps) {
  const xFrom = direction === "left" ? "0%" : "-50%";
  const xTo = direction === "left" ? "-50%" : "0%";

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex gap-0 w-max"
        animate={{ x: [xFrom, xTo] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex-shrink-0">
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Hover Card (scale + lift effect) ─────────────────────────────────────
export function HoverCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Hover Lift (lift only, no scale) ─────────────────────────────────────
export function HoverLift({
  children,
  className = "",
  amount = 8,
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -amount }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Float animation (gentle bobbing) ─────────────────────────────────────
export function FloatElement({
  children,
  className = "",
  yRange = 12,
  duration = 4,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  yRange?: number;
  duration?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -yRange, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

// ─── Reveal Line (single line slide-up with clip) ─────────────────────────
export function RevealLine({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "110%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, delay, ease: [0.33, 1, 0.68, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ─── Pulse Dot (green online indicator) ───────────────────────────────────
export function PulseDot({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex h-2.5 w-2.5 ${className}`}>
      <motion.span
        className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
        animate={{ scale: [1, 2, 1], opacity: [0.75, 0, 0.75] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
    </span>
  );
}

// ─── Glass Card ────────────────────────────────────────────────────────────
export function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl ${className}`}
      whileHover={{
        y: -4,
        backgroundColor: "rgba(255,255,255,0.08)",
        borderColor: "rgba(255,255,255,0.18)",
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// ─── Animated Number (shorthand for inline counting) ─────────────────────
export function CountUp({
  value,
  suffix = "",
  prefix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

// ─── Spotlight Card (mouse-tracking spotlight effect) ─────────────────────
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255,255,255,0.06)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
    cardRef.current.style.setProperty("--spotlight-color", spotlightColor);
  }, [spotlightColor]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      style={{
        "--mouse-x": "50%",
        "--mouse-y": "50%",
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

// ─── Typewriter Text ──────────────────────────────────────────────────────
export function TypewriterText({
  text,
  className = "",
  delay = 0,
  speed = 40,
}: {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView || started) return;
    setStarted(true);
    const timer = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, speed);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [inView, text, delay, speed, started]);

  return (
    <span ref={ref} className={className}>
      {displayed}
      {displayed.length < text.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block ml-0.5 w-0.5 h-[1em] bg-current align-middle"
        />
      )}
    </span>
  );
}

// ─── Stat Badge (floating metric badge) ───────────────────────────────────
export function StatBadge({
  value,
  label,
  icon: Icon,
  delay = 0,
  floatDelay = 0,
  accentColor = "rgba(255,255,255,0.1)",
}: {
  value: string;
  label: string;
  icon?: React.ElementType;
  delay?: number;
  floatDelay?: number;
  accentColor?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.33, 1, 0.68, 1] }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 4,
          delay: floatDelay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative backdrop-blur-md bg-white/[0.07] border border-white/[0.10] rounded-2xl px-5 py-4 flex items-center gap-3.5 cursor-default"
      >
        {Icon && (
          <div
            className="h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: accentColor }}
          >
            <Icon className="h-4 w-4 text-white/70" />
          </div>
        )}
        <div>
          <div className="text-white tracking-tight">{value}</div>
          <div className="text-xs text-white/40 mt-0.5">{label}</div>
        </div>
        {/* Sheen line */}
        <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </motion.div>
    </motion.div>
  );
}

// ─── Animated Line (horizontal reveal) ────────────────────────────────────
export function AnimatedLine({
  className = "",
  delay = 0,
  color = "rgba(255,255,255,0.08)",
}: {
  className?: string;
  delay?: number;
  color?: string;
}) {
  return (
    <motion.div
      className={`h-px ${className}`}
      style={{ background: color }}
      initial={{ scaleX: 0, transformOrigin: "left" }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1, delay, ease: [0.33, 1, 0.68, 1] }}
    />
  );
}