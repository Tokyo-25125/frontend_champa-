import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Clock,
  Shield,
  Users,
  Calendar,
  Video,
  Heart,
  Activity,
  Stethoscope,
  Star,
  CheckCircle,
  Sparkles,
  ChevronRight,
  Bot,
  Brain,
  FileCheck,
  Headphones,
  ClipboardList,
  Zap,
  TrendingUp,
  Award,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  AnimatedWords,
  MorphingText,
  GlowOrb,
  FadeUp,
  StaggerContainer,
  StaggerItem,
  Marquee,
  HoverLift,
  PulseDot,
  CountUp,
  RevealLine,
  AnimatedGradientText,
  SpotlightCard,
  StatBadge,
  AnimatedLine,
} from "../components/animated-elements";
import { useRef } from "react";

// ─── Feature Card (with spotlight + colored accent) ───────────────────────
const featureAccents = [
  { from: "rgba(59,130,246,0.15)", via: "rgba(59,130,246,0.06)", icon: "text-blue-400/70" },
  { from: "rgba(168,85,247,0.15)", via: "rgba(168,85,247,0.06)", icon: "text-purple-400/70" },
  { from: "rgba(16,185,129,0.15)", via: "rgba(16,185,129,0.06)", icon: "text-emerald-400/70" },
  { from: "rgba(245,158,11,0.15)", via: "rgba(245,158,11,0.06)", icon: "text-amber-400/70" },
  { from: "rgba(239,68,68,0.15)", via: "rgba(239,68,68,0.06)", icon: "text-rose-400/70" },
  { from: "rgba(20,184,166,0.15)", via: "rgba(20,184,166,0.06)", icon: "text-teal-400/70" },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  index: number;
}) {
  const accent = featureAccents[index % featureAccents.length];
  return (
    <motion.div
      className="group relative p-6 rounded-2xl border border-border bg-card hover:border-foreground/15 transition-all duration-300 cursor-default overflow-hidden card-shadow"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Hover gradient accent */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 30% 40%, ${accent.from} 0%, transparent 70%)`,
        }}
      />
      <div className="relative z-10">
        <div
          className="h-11 w-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
          style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.via})` }}
        >
          <Icon className={`h-5 w-5 ${accent.icon}`} />
        </div>
        <h3 className="text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

// ─── Service Card ─────────────────────────────────────────────────────────
function ServiceCard({
  icon: Icon,
  title,
  description,
  image,
  index,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  image: string;
  index: number;
}) {
  return (
    <motion.div
      className="group relative rounded-3xl overflow-hidden bg-card border border-border card-shadow"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6 }}
    >
      <div className="relative h-52 overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {/* Service badge */}
        <div className="absolute bottom-4 left-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-white text-xs">
            <Icon className="h-3 w-3" />
            {title}
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{description}</p>
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm text-foreground/50 hover:text-foreground transition-colors group/link"
        >
          Learn more
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Testimonial Card ─────────────────────────────────────────────────────
function TestimonialCard({
  name,
  role,
  content,
  rating,
}: {
  name: string;
  role: string;
  content: string;
  rating: number;
}) {
  return (
    <div className="testimonial-glow flex-shrink-0 w-[360px] sm:w-[400px] mx-3 p-6 rounded-2xl bg-white/[0.04] border border-white/[0.07] backdrop-blur-sm">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-white/65 text-sm leading-relaxed mb-5">"{content}"</p>
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-white/15 to-white/5 flex items-center justify-center text-white/70 text-sm border border-white/10">
          {name[0]}
        </div>
        <div>
          <p className="text-white/80 text-sm">{name}</p>
          <p className="text-white/30 text-xs">{role}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Stats Bar ─────────────────────────────────────────────────────────────
function StatItem({ value, suffix, label, index }: { value: number; suffix: string; label: string; index: number }) {
  return (
    <motion.div
      className="text-center relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="text-4xl sm:text-5xl text-white mb-2 tracking-tight tabular-nums">
        <CountUp value={value} suffix={suffix} />
      </div>
      <div className="text-sm text-white/35">{label}</div>
    </motion.div>
  );
}

// ─── Main Home Page ────────────────────────────────────────────────────────
export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  const features = [
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock access to healthcare professionals for your peace of mind.",
    },
    {
      icon: Video,
      title: "Telemedicine Services",
      description: "Consult with doctors from the comfort of your home via secure video calls.",
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Your health data is secure with our industry-leading privacy standards.",
    },
    {
      icon: Users,
      title: "Expert Specialists",
      description: "Access to board-certified specialists across multiple healthcare fields.",
    },
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description: "Book appointments online in just a few clicks, anytime, anywhere.",
    },
    {
      icon: Heart,
      title: "Patient-Centered Care",
      description: "Compassionate care tailored to your unique health needs and goals.",
    },
  ];

  const services = [
    {
      icon: Stethoscope,
      title: "Primary Care",
      description: "Comprehensive healthcare for the whole family, from routine checkups to chronic disease management.",
      image: "https://images.unsplash.com/photo-1758691462749-a95ce1bd7f96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoZWFsdGhjYXJlJTIwZG9jdG9yJTIwcGF0aWVudCUyMGNvbnN1bHRhdGlvbnxlbnwxfHx8fDE3NzE2OTIyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      icon: Activity,
      title: "Specialty Care",
      description: "Expert care from specialists in cardiology, orthopedics, neurology, and more.",
      image: "https://images.unsplash.com/photo-1758653500534-a47f6cd8abb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVhbSUyMGhvc3BpdGFsfGVufDF8fHx8MTc3MTU5OTM0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      icon: Video,
      title: "Telemedicine",
      description: "Virtual consultations with our healthcare providers from anywhere, at any time.",
      image: "https://images.unsplash.com/photo-1758691461916-dc7894eb8f94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVjaG5vbG9neSUyMHRlbGVtZWRpY2luZXxlbnwxfHx8fDE3NzE2OTIyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient since 2021",
      content: "HealthCare Plus has transformed my healthcare experience. The telemedicine feature is incredibly convenient, and the doctors are always professional and caring.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Patient since 2020",
      content: "I appreciate the easy online booking system and the short wait times. The staff is friendly and the facilities are always clean and modern.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Patient since 2022",
      content: "As someone managing a chronic condition, having 24/7 access to my care team has been life-changing. I feel supported and well-cared for.",
      rating: 5,
    },
    {
      name: "David Park",
      role: "Patient since 2019",
      content: "The specialists here are world-class. My orthopedic surgeon explained everything thoroughly and the recovery plan was excellent.",
      rating: 5,
    },
    {
      name: "Lisa Thompson",
      role: "Patient since 2023",
      content: "Quick, efficient, and genuinely caring. I never feel rushed during my appointments. The patient portal is so easy to use.",
      rating: 5,
    },
    {
      name: "James Williams",
      role: "Patient since 2021",
      content: "From booking to follow-up, every interaction with HealthCare Plus has been seamless. Truly modern healthcare done right.",
      rating: 5,
    },
  ];

  const stats = [
    { value: 50000, suffix: "+", label: "Patients Served" },
    { value: 100, suffix: "+", label: "Healthcare Professionals" },
    { value: 98, suffix: "%", label: "Satisfaction Rate" },
    { value: 15, suffix: "+", label: "Years of Excellence" },
  ];

  const trustBadges = [
    "HIPAA Compliant",
    "Board-Certified Doctors",
    "Accredited Facility",
    "24/7 Emergency Care",
    "Telehealth Available",
    "Insurance Accepted",
    "Patient-Centered Care",
    "Award-Winning Care",
    "AI-Powered Platform",
    "Evidence-Based Medicine",
  ];

  const morphingWords = [
    "modern healthcare",
    "compassionate care",
    "expert specialists",
    "24/7 support",
  ];

  return (
    <div className="flex flex-col">

      {/* ── Hero Section ─────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f0f0e]"
      >
        {/* Background gradient orbs */}
        <GlowOrb
          className="w-[700px] h-[700px] opacity-[0.20]"
          style={{
            background: "radial-gradient(circle, rgba(180,120,60,1) 0%, rgba(120,60,20,0.4) 50%, transparent 70%)",
            top: "-15%",
            right: "-10%",
          }}
          duration={14}
          delay={0}
        />
        <GlowOrb
          className="w-[500px] h-[500px] opacity-[0.14]"
          style={{
            background: "radial-gradient(circle, rgba(60,100,180,1) 0%, rgba(40,60,140,0.4) 50%, transparent 70%)",
            bottom: "5%",
            left: "-8%",
          }}
          duration={10}
          delay={3}
        />
        <GlowOrb
          className="w-[300px] h-[300px] opacity-[0.10]"
          style={{
            background: "radial-gradient(circle, rgba(80,160,120,1) 0%, transparent 70%)",
            top: "40%",
            left: "30%",
          }}
          duration={16}
          delay={1.5}
        />

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        <motion.div
          className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex justify-center mb-8"
            >
              <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/55 text-sm backdrop-blur-sm">
                <PulseDot />
                Trusted by 50,000+ patients worldwide
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-[clamp(2.8rem,8vw,7rem)] text-white mb-6 leading-[1.05] tracking-tight">
              <AnimatedWords text="Your Health," inView={false} delay={0.25} />
              <br />
              <span className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.55, ease: [0.33, 1, 0.68, 1] }}
                >
                  <AnimatedGradientText
                    fromColor="rgba(255,255,255,1)"
                    toColor="rgba(255,255,255,0.35)"
                  >
                    Our Priority
                  </AnimatedGradientText>
                </motion.span>
              </span>
            </h1>

            {/* Morphing subtitle */}
            <motion.p
              className="text-lg sm:text-xl text-white/45 mb-12 max-w-xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
            >
              Experience{" "}
              <MorphingText
                words={morphingWords}
                className="text-white/75"
              />{" "}
              with compassionate professionals and cutting-edge technology.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 justify-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.05 }}
            >
              <Link to="/book-appointment">
                <motion.button
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f0f0e] text-sm font-medium hover:bg-white/90 transition-colors"
                  style={{ animation: "btn-glow 3s ease-in-out infinite" }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Appointment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/12 text-white/60 text-sm hover:border-white/28 hover:text-white transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore Services
                </motion.button>
              </Link>
            </motion.div>

            {/* Floating Stat Badges */}
            <motion.div
              className="flex flex-wrap justify-center gap-3 mb-14"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.3 }}
            >
              <StatBadge
                value="50,000+"
                label="Patients Served"
                icon={Users}
                delay={1.35}
                floatDelay={0}
                accentColor="rgba(59,130,246,0.2)"
              />
              <StatBadge
                value="98%"
                label="Satisfaction Rate"
                icon={TrendingUp}
                delay={1.5}
                floatDelay={1.2}
                accentColor="rgba(16,185,129,0.2)"
              />
              <StatBadge
                value="24/7"
                label="Expert Support"
                icon={Award}
                delay={1.65}
                floatDelay={0.6}
                accentColor="rgba(168,85,247,0.2)"
              />
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.8 }}
            >
              {[
                { icon: Shield, text: "HIPAA Compliant" },
                { icon: CheckCircle, text: "Board-Certified Doctors" },
                { icon: Sparkles, text: "Accredited Facility" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-white/30 text-sm">
                  <item.icon className="h-3.5 w-3.5" />
                  {item.text}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>

      {/* ── Trust Badges Marquee ──────────────────────────────────────── */}
      <section className="py-5 bg-background border-y border-border overflow-hidden">
        <Marquee
          speed={50}
          items={trustBadges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2.5 px-7 text-sm text-muted-foreground/70">
              <motion.span
                className="h-1 w-1 rounded-full bg-foreground/20 flex-shrink-0"
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
              {badge}
            </div>
          ))}
        />
      </section>

      {/* ── Stats Section ─────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0f0f0e] relative overflow-hidden">
        <GlowOrb
          className="w-[400px] h-[400px] opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, rgba(180,120,60,1) 0%, transparent 70%)",
            top: "-20%",
            left: "20%",
          }}
          duration={18}
        />

        {/* Animated divider lines */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
            {stats.map((stat, index) => (
              <div key={index} className="relative px-6 py-2">
                {/* Vertical divider */}
                {index > 0 && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-12 w-px bg-white/[0.06] hidden md:block" />
                )}
                <StatItem {...stat} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Section ──────────────────────────────────────────── */}
      <section className="py-24 bg-background relative overflow-hidden mesh-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="max-w-2xl mb-16">
            <FadeUp delay={0}>
              <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-full px-3 py-1 mb-4">
                <Sparkles className="h-3 w-3" />
                Why choose us
              </span>
            </FadeUp>
            <RevealLine>
              <h2 className="text-3xl sm:text-4xl text-foreground tracking-tight mb-4">
                Everything you need
                <br />
                for better care
              </h2>
            </RevealLine>
            <FadeUp delay={0.2}>
              <p className="text-muted-foreground leading-relaxed">
                We combine cutting-edge technology with compassionate care to provide
                you with the best healthcare experience possible.
              </p>
            </FadeUp>
          </div>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.08}>
            {features.map((feature, index) => (
              <StaggerItem key={index}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  index={index}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Agentic Teams Section (Sully.ai-Inspired) ─────────────────── */}
      <section className="relative py-32 bg-[#0f0f0e] overflow-hidden">
        {/* Multiple animated orbs */}
        <GlowOrb
          className="w-[800px] h-[800px] opacity-[0.14]"
          style={{
            background: "radial-gradient(circle, rgba(120,80,200,1) 0%, rgba(80,40,160,0.4) 40%, transparent 70%)",
            top: "-20%",
            left: "-15%",
          }}
          duration={18}
          delay={0}
        />
        <GlowOrb
          className="w-[600px] h-[600px] opacity-[0.10]"
          style={{
            background: "radial-gradient(circle, rgba(60,180,140,1) 0%, rgba(40,120,100,0.3) 50%, transparent 70%)",
            bottom: "-10%",
            right: "-10%",
          }}
          duration={14}
          delay={2}
        />
        <GlowOrb
          className="w-[350px] h-[350px] opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, rgba(200,140,60,1) 0%, transparent 70%)",
            top: "50%",
            right: "25%",
          }}
          duration={20}
          delay={4}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Main headline */}
          <div className="max-w-4xl mx-auto text-center mb-20">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs text-white/25 border border-white/8 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
                <Zap className="h-3 w-3 text-amber-400/80" />
                AI-Powered Platform
              </span>
            </FadeUp>

            <RevealLine>
              <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] text-white tracking-tight mb-3 leading-[1.1]">
                Your entire healthcare
              </h2>
            </RevealLine>
            <RevealLine delay={0.15}>
              <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight mb-8 leading-[1.1]">
                <span className="text-white">organization can run on </span>
                <AnimatedGradientText
                  fromColor="rgba(255,255,255,1)"
                  toColor="rgba(160,120,255,0.65)"
                >
                  HealthCare Plus
                </AnimatedGradientText>
              </h2>
            </RevealLine>

            <FadeUp delay={0.35}>
              <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
                Task our agentic teams with collecting context and providing
                top-notch clinician support at every stage in a patient's journey.
              </p>
            </FadeUp>
          </div>

          {/* Journey Pipeline - Connected Cards with spotlight */}
          <div className="relative max-w-6xl mx-auto">
            {/* Animated connecting line */}
            <motion.div
              className="absolute top-1/2 left-[12.5%] right-[12.5%] h-px hidden lg:block"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent)",
              }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
            />
            {/* Animated progress dot along the line */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/40 hidden lg:block"
              initial={{ left: "12.5%", opacity: 0 }}
              whileInView={{ left: ["12.5%", "87.5%"], opacity: [0, 1, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 3, delay: 1, ease: "easeInOut" }}
            />

            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.12}>
              {[
                {
                  icon: ClipboardList,
                  stage: "01",
                  title: "Intake & Triage",
                  description: "AI agents collect patient history, symptoms, and vitals before the visit even begins.",
                  gradient: "from-blue-500/15 to-blue-600/5",
                  dotColor: "bg-blue-400",
                  accent: "rgba(59,130,246,0.2)",
                },
                {
                  icon: Brain,
                  stage: "02",
                  title: "Clinical Decision",
                  description: "Real-time diagnostic support with evidence-based recommendations for clinicians.",
                  gradient: "from-purple-500/15 to-purple-600/5",
                  dotColor: "bg-purple-400",
                  accent: "rgba(168,85,247,0.2)",
                },
                {
                  icon: FileCheck,
                  stage: "03",
                  title: "Documentation",
                  description: "Automated charting and coding that captures every detail accurately, instantly.",
                  gradient: "from-emerald-500/15 to-emerald-600/5",
                  dotColor: "bg-emerald-400",
                  accent: "rgba(16,185,129,0.2)",
                },
                {
                  icon: Headphones,
                  stage: "04",
                  title: "Follow-Up Care",
                  description: "Intelligent post-visit monitoring, reminders, and continuous patient engagement.",
                  gradient: "from-amber-500/15 to-amber-600/5",
                  dotColor: "bg-amber-400",
                  accent: "rgba(245,158,11,0.2)",
                },
              ].map((item, index) => (
                <StaggerItem key={index}>
                  <SpotlightCard className="group relative h-full rounded-2xl">
                    <motion.div
                      className="group relative h-full"
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      {/* Card */}
                      <div className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-sm overflow-hidden h-full">
                        {/* Hover gradient */}
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                        />

                        {/* Animated top line */}
                        <motion.div
                          className="absolute top-0 left-0 right-0 h-px"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${item.accent.replace('0.2', '0.4')}, transparent)`,
                          }}
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.5 + index * 0.15 }}
                        />

                        <div className="relative z-10">
                          {/* Stage number + icon */}
                          <div className="flex items-center justify-between mb-5">
                            <div
                              className="h-11 w-11 rounded-xl border border-white/[0.08] flex items-center justify-center group-hover:border-white/[0.15] transition-all duration-300"
                              style={{ background: item.accent }}
                            >
                              <item.icon className="h-5 w-5 text-white/60 group-hover:text-white/80 transition-colors" />
                            </div>
                            <span className="text-xs text-white/12 tracking-widest font-mono">
                              {item.stage}
                            </span>
                          </div>

                          {/* Title with animated dot */}
                          <div className="flex items-center gap-2 mb-3">
                            <motion.span
                              className={`h-1.5 w-1.5 rounded-full ${item.dotColor}`}
                              animate={{
                                opacity: [0.4, 1, 0.4],
                                scale: [0.8, 1.2, 0.8],
                              }}
                              transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                delay: index * 0.4,
                              }}
                            />
                            <h3 className="text-white text-sm">{item.title}</h3>
                          </div>

                          <p className="text-sm text-white/30 leading-relaxed group-hover:text-white/50 transition-colors duration-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Bottom CTA */}
          <FadeUp delay={0.6}>
            <div className="text-center mt-16">
              <Link to="/services">
                <motion.button
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f0f0e] text-sm font-medium hover:bg-white/90 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  See How It Works
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Services Section ──────────────────────────────────────────── */}
      <section className="py-24 bg-muted relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6">
            <div>
              <FadeUp>
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border/50 rounded-full px-3 py-1 mb-4">
                  <Activity className="h-3 w-3" />
                  Our services
                </span>
              </FadeUp>
              <RevealLine>
                <h2 className="text-3xl sm:text-4xl text-foreground tracking-tight">
                  Care for every need
                </h2>
              </RevealLine>
            </div>
            <FadeUp delay={0.2}>
              <Link to="/services">
                <motion.button
                  className="inline-flex items-center gap-2 text-sm text-foreground/55 hover:text-foreground transition-colors group"
                  whileHover={{ x: 3 }}
                >
                  View all services
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </motion.button>
              </Link>
            </FadeUp>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials Section (Dark) ───────────────────────────────── */}
      <section className="py-24 bg-[#0f0f0e] relative overflow-hidden">
        <GlowOrb
          className="w-[500px] h-[500px] opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, rgba(60,100,180,1) 0%, transparent 70%)",
            top: "10%",
            right: "-5%",
          }}
          duration={16}
          delay={2}
        />
        <GlowOrb
          className="w-[400px] h-[400px] opacity-[0.05]"
          style={{
            background: "radial-gradient(circle, rgba(80,160,120,1) 0%, transparent 70%)",
            bottom: "5%",
            left: "10%",
          }}
          duration={14}
          delay={1}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-14 relative z-10">
          <div className="text-center">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs text-white/25 border border-white/8 rounded-full px-3 py-1 mb-5">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                Patient stories
              </span>
            </FadeUp>
            <RevealLine>
              <h2 className="text-3xl sm:text-4xl text-white tracking-tight mb-4">
                What our patients say
              </h2>
            </RevealLine>
            <FadeUp delay={0.2}>
              <p className="text-white/35 max-w-lg mx-auto">
                Real experiences from the people we care for every day.
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Dual Marquee rows */}
        <div className="space-y-4 relative z-10 pb-2">
          <Marquee
            speed={45}
            direction="left"
            items={testimonials.slice(0, 3).map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          />
          <Marquee
            speed={38}
            direction="right"
            items={testimonials.slice(3).map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          />
        </div>

        {/* Side fades */}
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#0f0f0e] to-transparent pointer-events-none z-20" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#0f0f0e] to-transparent pointer-events-none z-20" />
      </section>

      {/* ── Large CTA Banner ──────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="relative rounded-3xl overflow-hidden bg-[#0f0f0e]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Orbs inside banner */}
            <GlowOrb
              className="w-[400px] h-[400px] opacity-[0.18]"
              style={{
                background: "radial-gradient(circle, rgba(180,120,60,1) 0%, transparent 70%)",
                top: "-10%",
                right: "5%",
              }}
              duration={12}
            />
            <GlowOrb
              className="w-[300px] h-[300px] opacity-[0.12]"
              style={{
                background: "radial-gradient(circle, rgba(80,120,200,1) 0%, transparent 70%)",
                bottom: "-10%",
                left: "20%",
              }}
              duration={14}
              delay={2}
            />

            {/* Grid texture */}
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />

            <div className="relative z-10 p-10 sm:p-14 lg:p-20">
              <div className="grid lg:grid-cols-2 gap-14 items-center">
                <div>
                  <FadeUp>
                    <span className="inline-flex items-center gap-2 text-xs text-white/25 border border-white/8 rounded-full px-3 py-1 mb-6">
                      <Sparkles className="h-3 w-3 text-amber-400/70" />
                      Start today
                    </span>
                  </FadeUp>
                  <RevealLine>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-5 leading-[1.1]">
                      Ready to experience better healthcare?
                    </h2>
                  </RevealLine>
                  <FadeUp delay={0.2}>
                    <p className="text-white/45 leading-relaxed mb-10">
                      Join thousands of satisfied patients who trust HealthCare Plus
                      with their health. Book your first appointment today and
                      experience the difference.
                    </p>
                  </FadeUp>
                  <FadeUp delay={0.3}>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link to="/book-appointment">
                        <motion.button
                          className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f0f0e] text-sm font-medium hover:bg-white/90 transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Book Appointment
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </motion.button>
                      </Link>
                      <Link to="/contact">
                        <motion.button
                          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/12 text-white/60 text-sm hover:border-white/28 hover:text-white transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Contact Us
                        </motion.button>
                      </Link>
                    </div>
                  </FadeUp>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "50K+", label: "Happy patients", icon: Users, accent: "rgba(59,130,246,0.15)" },
                    { value: "98%", label: "Satisfaction rate", icon: TrendingUp, accent: "rgba(16,185,129,0.15)" },
                    { value: "100+", label: "Specialists", icon: Award, accent: "rgba(168,85,247,0.15)" },
                    { value: "24/7", label: "Always available", icon: Clock, accent: "rgba(245,158,11,0.15)" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="group p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-300 cursor-default"
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                      whileHover={{ y: -3 }}
                    >
                      <div
                        className="h-8 w-8 rounded-lg flex items-center justify-center mb-3"
                        style={{ background: item.accent }}
                      >
                        <item.icon className="h-3.5 w-3.5 text-white/50" />
                      </div>
                      <div className="text-2xl text-white mb-1 tracking-tight">{item.value}</div>
                      <div className="text-xs text-white/35">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
