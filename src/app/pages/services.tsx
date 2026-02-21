import { Link } from "react-router";
import {
  Video,
  Stethoscope,
  Activity,
  Heart,
  Brain,
  Bone,
  Eye,
  Baby,
  Syringe,
  Pill,
  UserCheck,
  Clock,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  GlowOrb,
  HoverLift,
  RevealLine,
  AnimatedGradientText,
} from "../components/animated-elements";
import { motion } from "motion/react";

export function ServicesPage() {
  const mainServices = [
    {
      id: "telemedicine",
      icon: Video,
      title: "Telemedicine",
      description:
        "Connect with healthcare providers from anywhere through secure video consultations. Get expert medical advice without leaving your home.",
      features: [
        "24/7 Virtual Consultations",
        "Prescription Management",
        "Secure Video Platform",
        "Quick Response Times",
      ],
      image:
        "https://images.unsplash.com/photo-1758691461916-dc7894eb8f94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVjaG5vbG9neSUyMHRlbGVtZWRpY2luZXxlbnwxfHx8fDE3NzE2OTIyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "primary-care",
      icon: Stethoscope,
      title: "Primary Care",
      description:
        "Comprehensive healthcare for patients of all ages. From routine checkups to chronic disease management, we're here for you.",
      features: [
        "Annual Physical Exams",
        "Preventive Care",
        "Chronic Disease Management",
        "Health Screenings",
      ],
      image:
        "https://images.unsplash.com/photo-1758691462749-a95ce1bd7f96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoZWFsdGhjYXJlJTIwZG9jdG9yJTIwcGF0aWVudCUyMGNvbnN1bHRhdGlvbnxlbnwxfHx8fDE3NzE2OTIyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "specialty-care",
      icon: Activity,
      title: "Specialty Care",
      description:
        "Expert specialists across multiple medical fields, all working together to provide you with comprehensive care.",
      features: [
        "Board-Certified Specialists",
        "Coordinated Care Teams",
        "Advanced Diagnostics",
        "Personalized Treatment Plans",
      ],
      image:
        "https://images.unsplash.com/photo-1758653500534-a47f6cd8abb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVhbSUyMGhvc3BpdGFsfGVufDF8fHx8MTc3MTU5OTM0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const specialties = [
    { icon: Heart, title: "Cardiology", description: "Heart and cardiovascular care from experienced cardiologists." },
    { icon: Brain, title: "Neurology", description: "Expert treatment for neurological conditions and disorders." },
    { icon: Bone, title: "Orthopedics", description: "Comprehensive care for bones, joints, and musculoskeletal issues." },
    { icon: Eye, title: "Ophthalmology", description: "Complete eye care and vision health services." },
    { icon: Baby, title: "Pediatrics", description: "Specialized care for infants, children, and adolescents." },
    { icon: UserCheck, title: "Dermatology", description: "Expert skin care and treatment for dermatological conditions." },
  ];

  const additionalServices = [
    { icon: Syringe, title: "Vaccinations", description: "Comprehensive immunization services for all ages." },
    { icon: Pill, title: "Pharmacy Services", description: "On-site pharmacy for convenient prescription fulfillment." },
    { icon: Activity, title: "Laboratory Services", description: "State-of-the-art diagnostic testing and analysis." },
    { icon: Clock, title: "Urgent Care", description: "Walk-in care for non-life-threatening conditions." },
  ];

  return (
    <div className="flex flex-col">
      {/* ── Hero Section ─────────────────────────────────────────────── */}
      <section className="relative py-28 bg-[#0f0f0e] overflow-hidden">
        <GlowOrb
          className="w-[500px] h-[500px] opacity-[0.15]"
          style={{
            background: "radial-gradient(circle, rgba(180,120,60,1) 0%, transparent 70%)",
            top: "-20%",
            right: "0%",
          }}
          duration={14}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2 text-xs text-white/30 border border-white/10 rounded-full px-3 py-1">
                <Activity className="h-3 w-3" />
                Our Services
              </span>
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
                className="inline-block"
              >
                Healthcare Services
              </motion.span>
              <br />
              <AnimatedGradientText fromColor="rgba(255,255,255,0.9)" toColor="rgba(255,255,255,0.35)">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.33, 1, 0.68, 1] }}
                  className="inline-block"
                >
                  Designed for You
                </motion.span>
              </AnimatedGradientText>
            </h1>
            <motion.p
              className="text-white/50 text-lg mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Comprehensive medical care tailored to your needs. From primary care to
              specialized treatment, we're here to support your health journey.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
            >
              <Link to="/book-appointment">
                <motion.button
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f0f0e] text-sm font-medium hover:bg-white/90 transition-colors group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book an Appointment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Main Services ─────────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-28">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`grid lg:grid-cols-2 gap-14 items-center`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="h-12 w-12 rounded-xl bg-foreground/5 flex items-center justify-center mb-6">
                    <service.icon className="h-6 w-6 text-foreground/60" />
                  </div>
                  <h2 className="text-3xl text-foreground mb-4 tracking-tight">{service.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                      >
                        <CheckCircle className="h-4 w-4 text-foreground/40 flex-shrink-0" />
                        <span className="text-sm text-foreground/80">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Link to="/book-appointment">
                    <motion.button
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-foreground text-background text-sm hover:bg-foreground/90 transition-colors group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Schedule a Visit
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                  </Link>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <HoverLift amount={6}>
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-auto"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                    </div>
                  </HoverLift>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Specialties ───────────────────────────────────────────────── */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border/50 rounded-full px-3 py-1 mb-4">
                <Heart className="h-3 w-3" />
                Specialties
              </span>
            </FadeUp>
            <RevealLine>
              <h2 className="text-3xl sm:text-4xl text-foreground tracking-tight mb-4">
                Medical Specialties
              </h2>
            </RevealLine>
            <FadeUp delay={0.2}>
              <p className="text-muted-foreground max-w-xl leading-relaxed">
                Access to board-certified specialists across a wide range of medical fields.
              </p>
            </FadeUp>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.07}>
            {specialties.map((specialty, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-foreground/15 transition-colors"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="h-10 w-10 rounded-xl bg-foreground/5 flex items-center justify-center mb-4 group-hover:bg-foreground/8 transition-colors">
                    <specialty.icon className="h-5 w-5 text-foreground/50" />
                  </div>
                  <h3 className="text-foreground mb-2">{specialty.title}</h3>
                  <p className="text-sm text-muted-foreground">{specialty.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Additional Services ───────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <FadeUp>
              <h2 className="text-3xl sm:text-4xl text-foreground tracking-tight mb-4">
                Additional Services
              </h2>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Comprehensive support services to complement your healthcare experience.
              </p>
            </FadeUp>
          </div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" staggerDelay={0.08}>
            {additionalServices.map((service, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="group p-6 rounded-2xl bg-card border border-border text-center hover:border-foreground/15 transition-colors"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="h-10 w-10 rounded-xl bg-foreground/5 flex items-center justify-center mb-4 mx-auto group-hover:bg-foreground/8 transition-colors">
                    <service.icon className="h-5 w-5 text-foreground/50" />
                  </div>
                  <h3 className="text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── CTA Section ───────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0f0f0e] relative overflow-hidden">
        <GlowOrb
          className="w-[500px] h-[500px] opacity-[0.12]"
          style={{
            background: "radial-gradient(circle, rgba(180,120,60,1) 0%, transparent 70%)",
            bottom: "-20%",
            left: "10%",
          }}
          duration={12}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <RevealLine>
              <h2 className="text-3xl sm:text-4xl text-white tracking-tight mb-4">
                Need Help Choosing a Service?
              </h2>
            </RevealLine>
            <FadeUp delay={0.1}>
              <p className="text-white/50 mb-10">
                Our care coordinators are here to help you find the right service for your needs.
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/contact">
                  <motion.button
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f0f0e] text-sm font-medium hover:bg-white/90 transition-colors group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Contact Us
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </Link>
                <Link to="/book-appointment">
                  <motion.button
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 text-white/70 text-sm hover:border-white/30 hover:text-white transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Book Appointment
                  </motion.button>
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
