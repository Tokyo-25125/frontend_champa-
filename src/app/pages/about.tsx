import { motion } from "motion/react";
import { Heart, Award, Users, Target, TrendingUp, Shield, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  GlowOrb,
  HoverLift,
  RevealLine,
  CountUp,
  AnimatedGradientText,
} from "../components/animated-elements";
import { Link } from "react-router";

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "We treat every patient with empathy, respect, and dignity, ensuring they feel heard and valued.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards of medical care through continuous learning and innovation.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Our multidisciplinary teams work together to provide comprehensive, coordinated care.",
    },
    {
      icon: Target,
      title: "Patient-Centered",
      description: "Your health goals and preferences guide every decision we make about your care.",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "We embrace new technologies and approaches to improve patient outcomes.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We maintain the highest ethical standards and protect your privacy and trust.",
    },
  ];

  const team = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Chief Medical Officer",
      specialty: "Internal Medicine",
      image: "https://images.unsplash.com/photo-1758691463610-3c2ecf5fb3fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsJTIwc21pbGluZ3xlbnwxfHx8fDE3NzE2MDU1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Dr. Michael Chen",
      role: "Director of Cardiology",
      specialty: "Cardiovascular Medicine",
      image: "https://images.unsplash.com/photo-1758691462749-a95ce1bd7f96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoZWFsdGhjYXJlJTIwZG9jdG9yJTIwcGF0aWVudCUyMGNvbnN1bHRhdGlvbnxlbnwxfHx8fDE3NzE2OTIyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Head of Pediatrics",
      specialty: "Pediatric Medicine",
      image: "https://images.unsplash.com/photo-1758653500534-a47f6cd8abb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVhbSUyMGhvc3BpdGFsfGVufDF8fHx8MTc3MTU5OTM0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const milestones = [
    { year: "2010", event: "HealthCare Plus founded" },
    { year: "2015", event: "Opened state-of-the-art facility" },
    { year: "2018", event: "Launched telemedicine services" },
    { year: "2020", event: "Served 25,000+ patients" },
    { year: "2023", event: "Achieved 98% patient satisfaction" },
    { year: "2026", event: "50,000+ patients and counting" },
  ];

  return (
    <div className="flex flex-col">
      {/* ── Hero Section ─────────────────────────────────────────────── */}
      <section className="relative py-32 bg-[#0f0f0e] overflow-hidden">
        <GlowOrb
          className="w-[600px] h-[600px] opacity-[0.14]"
          style={{
            background: "radial-gradient(circle, rgba(80,140,100,1) 0%, transparent 70%)",
            top: "-20%",
            left: "20%",
          }}
          duration={16}
        />
        <GlowOrb
          className="w-[400px] h-[400px] opacity-[0.10]"
          style={{
            background: "radial-gradient(circle, rgba(60,100,180,1) 0%, transparent 70%)",
            bottom: "0%",
            right: "5%",
          }}
          duration={12}
          delay={2}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5"
            >
              <span className="inline-flex items-center gap-2 text-xs text-white/25 border border-white/8 rounded-full px-3 py-1">
                <Heart className="h-3 w-3" />
                Our Story
              </span>
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-6 leading-[1.1]">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
                className="inline-block"
              >
                About
              </motion.span>{" "}
              <AnimatedGradientText fromColor="rgba(255,255,255,0.9)" toColor="rgba(255,255,255,0.35)">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.33, 1, 0.68, 1] }}
                  className="inline-block"
                >
                  HealthCare Plus
                </motion.span>
              </AnimatedGradientText>
            </h1>
            <motion.p
              className="text-white/45 text-lg leading-relaxed max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              For over 15 years, we've been committed to providing exceptional healthcare
              with compassion, expertise, and innovation.
            </motion.p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Stats Strip ───────────────────────────────────────────────── */}
      <section className="py-16 bg-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 50000, suffix: "+", label: "Patients Served" },
              { value: 100, suffix: "+", label: "Healthcare Professionals" },
              { value: 15, suffix: "+", label: "Years of Excellence" },
              { value: 98, suffix: "%", label: "Patient Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl sm:text-5xl text-white mb-2 tracking-tight">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ──────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <HoverLift amount={5}>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1764727291644-5dcb0b1a0375?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwYXBwb2ludG1lbnQlMjBjbGluaWMlMjB3YWl0aW5nfGVufDF8fHx8MTc3MTY5MjIyMXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Healthcare facility"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                </div>
              </HoverLift>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="space-y-10"
            >
              <div>
                <RevealLine>
                  <h2 className="text-2xl text-foreground tracking-tight mb-3">Our Mission</h2>
                </RevealLine>
                <FadeUp delay={0.1}>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide accessible, compassionate, and high-quality healthcare services that
                    empower our patients to live healthier, happier lives.
                  </p>
                </FadeUp>
              </div>
              <div>
                <RevealLine>
                  <h2 className="text-2xl text-foreground tracking-tight mb-3">Our Vision</h2>
                </RevealLine>
                <FadeUp delay={0.1}>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the most trusted healthcare provider in our community, known for clinical
                    excellence, innovation, and patient-centered care.
                  </p>
                </FadeUp>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Core Values ───────────────────────────────────────────────── */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border/50 rounded-full px-3 py-1 mb-4">
                <Award className="h-3 w-3" />
                What guides us
              </span>
            </FadeUp>
            <RevealLine>
              <h2 className="text-3xl sm:text-4xl text-foreground tracking-tight mb-4">
                Our Core Values
              </h2>
            </RevealLine>
            <FadeUp delay={0.15}>
              <p className="text-muted-foreground max-w-xl leading-relaxed">
                These principles guide everything we do and define who we are as an organization.
              </p>
            </FadeUp>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.07}>
            {values.map((value, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-foreground/15 transition-colors"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="h-10 w-10 rounded-xl bg-foreground/5 flex items-center justify-center mb-4 group-hover:bg-foreground/8 transition-colors">
                    <value.icon className="h-5 w-5 text-foreground/50" />
                  </div>
                  <h3 className="text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Leadership Team ───────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border/50 rounded-full px-3 py-1 mb-4">
                <Users className="h-3 w-3" />
                The team
              </span>
            </FadeUp>
            <RevealLine>
              <h2 className="text-3xl sm:text-4xl text-foreground tracking-tight mb-4">
                Meet Our Leadership
              </h2>
            </RevealLine>
            <FadeUp delay={0.15}>
              <p className="text-muted-foreground max-w-xl leading-relaxed">
                Our experienced team of healthcare professionals is dedicated to your well-being.
              </p>
            </FadeUp>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {team.map((member, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="group rounded-3xl overflow-hidden border border-border bg-card"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{member.role}</p>
                    <p className="text-xs text-muted-foreground/60">{member.specialty}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <FadeUp>
              <h2 className="text-3xl sm:text-4xl text-foreground tracking-tight mb-4">
                Our Journey
              </h2>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Milestones that have shaped HealthCare Plus over the years.
              </p>
            </FadeUp>
          </div>

          <div className="max-w-4xl mx-auto">
            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.08}>
              {milestones.map((milestone, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="p-6 rounded-2xl bg-card border border-border text-center"
                    whileHover={{ y: -4, borderColor: "rgba(26,26,26,0.15)" }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="text-2xl text-foreground mb-2 tracking-tight">{milestone.year}</div>
                    <p className="text-sm text-muted-foreground">{milestone.event}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0f0f0e] relative overflow-hidden">
        <GlowOrb
          className="w-[500px] h-[500px] opacity-[0.12]"
          style={{
            background: "radial-gradient(circle, rgba(80,140,100,1) 0%, transparent 70%)",
            top: "-10%",
            right: "10%",
          }}
          duration={14}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <RevealLine>
              <h2 className="text-3xl sm:text-4xl text-white tracking-tight mb-4">
                Join Our Patient Family
              </h2>
            </RevealLine>
            <FadeUp delay={0.1}>
              <p className="text-white/50 mb-10">
                Experience healthcare that truly cares about you. Book an appointment today.
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <Link to="/book-appointment">
                <motion.button
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f0f0e] text-sm font-medium hover:bg-white/90 transition-colors group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Your Appointment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}