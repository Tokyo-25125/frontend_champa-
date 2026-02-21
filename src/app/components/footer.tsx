import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Heart,
  Shield,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  GlowOrb,
  RevealLine,
  PulseDot,
  AnimatedLine,
} from "./animated-elements";

const footerLinks = {
  services: [
    { label: "Primary Care", to: "/services#primary-care" },
    { label: "Telemedicine", to: "/services#telemedicine" },
    { label: "Specialty Care", to: "/services#specialty-care" },
    { label: "Cardiology", to: "/services" },
    { label: "Pediatrics", to: "/services" },
    { label: "Urgent Care", to: "/services" },
  ],
  company: [
    { label: "About Us", to: "/about" },
    { label: "Our Team", to: "/about" },
    { label: "Careers", to: "/about" },
    { label: "Press & Media", to: "/about" },
    { label: "Blog & Resources", to: "/resources" },
  ],
  patients: [
    { label: "Patient Portal", to: "/login" },
    { label: "Book Appointment", to: "/book-appointment" },
    { label: "Insurance Info", to: "/contact" },
    { label: "Billing & Payments", to: "/contact" },
    { label: "FAQs", to: "/contact" },
    { label: "Patient Rights", to: "/resources" },
  ],
};

const trustItems = [
  { icon: Shield, text: "HIPAA Compliant" },
  { icon: CheckCircle, text: "Accredited Facility" },
  { icon: Heart, text: "Patient-Centered" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-[#0a0a09] overflow-hidden">
      {/* Background orbs */}
      <GlowOrb
        className="w-[700px] h-[700px] opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, rgba(100,60,180,1) 0%, transparent 70%)",
          top: "-20%",
          left: "-10%",
        }}
        duration={20}
        delay={0}
      />
      <GlowOrb
        className="w-[500px] h-[500px] opacity-[0.06]"
        style={{
          background: "radial-gradient(circle, rgba(180,100,40,1) 0%, transparent 70%)",
          bottom: "10%",
          right: "-5%",
        }}
        duration={16}
        delay={3}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* ── Top CTA Banner ─────────────────────────────────────────── */}
      <div className="relative z-10 border-b border-white/[0.05]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              <div className="max-w-xl">
                <FadeUp>
                  <div className="flex items-center gap-2 mb-4">
                    <PulseDot />
                    <span className="text-xs text-white/30 tracking-wider uppercase">
                      Now accepting new patients
                    </span>
                  </div>
                </FadeUp>
                <RevealLine>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.1] mb-4">
                    Start your health journey with us
                  </h2>
                </RevealLine>
                <FadeUp delay={0.2}>
                  <p className="text-white/40 leading-relaxed">
                    Join over 50,000 patients who trust HealthCare Plus for
                    compassionate, expert medical care — available 24/7.
                  </p>
                </FadeUp>
              </div>

              <FadeUp delay={0.3} className="flex-shrink-0">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/book-appointment">
                    <motion.button
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0a0a09] text-sm font-medium hover:bg-white/90 transition-colors whitespace-nowrap"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Book Appointment
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                  </Link>
                  <Link to="/contact">
                    <motion.button
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-white/60 text-sm hover:border-white/25 hover:text-white transition-colors whitespace-nowrap"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Contact Us
                    </motion.button>
                  </Link>
                </div>
              </FadeUp>
            </div>

            {/* Trust items */}
            <FadeUp delay={0.4}>
              <div className="flex flex-wrap gap-6 mt-10 pt-10 border-t border-white/[0.05]">
                {trustItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white/25 text-sm">
                    <item.icon className="h-3.5 w-3.5" />
                    {item.text}
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* ── Main Links Grid ─────────────────────────────────────────── */}
      <div className="relative z-10 border-b border-white/[0.05]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-4">
              <FadeUp>
                <Link to="/" className="inline-flex items-center gap-2 mb-5 group">
                  <span className="text-lg text-white tracking-tight">
                    HealthCare<span className="font-medium">Plus</span>
                  </span>
                </Link>
                <p className="text-sm text-white/30 leading-relaxed mb-6 max-w-xs">
                  Providing compassionate, high-quality healthcare services to
                  our community since 2010. Your health, our priority.
                </p>
              </FadeUp>

              {/* Newsletter */}
              <FadeUp delay={0.1}>
                <p className="text-xs text-white/25 mb-3 uppercase tracking-wider">
                  Health tips & updates
                </p>
                {subscribed ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-emerald-400/70 text-sm"
                  >
                    <CheckCircle className="h-4 w-4" />
                    You're subscribed!
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-white/5 border border-white/8 text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-white/20 transition-colors"
                    />
                    <motion.button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white/60 hover:bg-white/15 hover:text-white transition-colors flex-shrink-0"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </form>
                )}
              </FadeUp>

              {/* Social Links */}
              <FadeUp delay={0.2}>
                <div className="flex gap-2.5 mt-6">
                  {[
                    { icon: Twitter, label: "Twitter", href: "#" },
                    { icon: Linkedin, label: "LinkedIn", href: "#" },
                    { icon: Instagram, label: "Instagram", href: "#" },
                    { icon: Facebook, label: "Facebook", href: "#" },
                  ].map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="h-9 w-9 rounded-xl border border-white/8 flex items-center justify-center text-white/30 hover:text-white/70 hover:border-white/20 transition-colors"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <social.icon className="h-3.5 w-3.5" />
                    </motion.a>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* Services */}
            <div className="col-span-1 md:col-span-2">
              <StaggerContainer staggerDelay={0.05}>
                <StaggerItem>
                  <p className="text-xs text-white/20 uppercase tracking-wider mb-5">
                    Services
                  </p>
                </StaggerItem>
                <ul className="space-y-2.5">
                  {footerLinks.services.map((link) => (
                    <StaggerItem key={link.label}>
                      <li>
                        <Link
                          to={link.to}
                          className="text-sm text-white/35 hover:text-white/70 transition-colors flex items-center gap-1 group"
                        >
                          {link.label}
                        </Link>
                      </li>
                    </StaggerItem>
                  ))}
                </ul>
              </StaggerContainer>
            </div>

            {/* Company */}
            <div className="col-span-1 md:col-span-2">
              <StaggerContainer staggerDelay={0.05}>
                <StaggerItem>
                  <p className="text-xs text-white/20 uppercase tracking-wider mb-5">
                    Company
                  </p>
                </StaggerItem>
                <ul className="space-y-2.5">
                  {footerLinks.company.map((link) => (
                    <StaggerItem key={link.label}>
                      <li>
                        <Link
                          to={link.to}
                          className="text-sm text-white/35 hover:text-white/70 transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    </StaggerItem>
                  ))}
                </ul>
              </StaggerContainer>
            </div>

            {/* Patients */}
            <div className="col-span-1 md:col-span-2">
              <StaggerContainer staggerDelay={0.05}>
                <StaggerItem>
                  <p className="text-xs text-white/20 uppercase tracking-wider mb-5">
                    For Patients
                  </p>
                </StaggerItem>
                <ul className="space-y-2.5">
                  {footerLinks.patients.map((link) => (
                    <StaggerItem key={link.label}>
                      <li>
                        <Link
                          to={link.to}
                          className="text-sm text-white/35 hover:text-white/70 transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    </StaggerItem>
                  ))}
                </ul>
              </StaggerContainer>
            </div>

            {/* Contact */}
            <div className="col-span-2 md:col-span-2">
              <FadeUp>
                <p className="text-xs text-white/20 uppercase tracking-wider mb-5">
                  Contact
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Phone className="h-3.5 w-3.5 text-white/20 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-white/40">(555) 123-4567</p>
                      <p className="text-xs text-white/20">24/7 Emergency</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="h-3.5 w-3.5 text-white/20 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-white/40 break-all">info@healthcareplus.com</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="h-3.5 w-3.5 text-white/20 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-white/40">123 Medical Center Dr</p>
                      <p className="text-sm text-white/40">New York, NY 10001</p>
                    </div>
                  </li>
                </ul>

                {/* Emergency CTA */}
                <motion.a
                  href="tel:+15559876543"
                  className="inline-flex items-center gap-2 mt-5 px-4 py-2.5 rounded-xl border border-red-500/20 text-red-400/60 text-xs hover:border-red-500/40 hover:text-red-400/80 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-50" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                  </span>
                  Emergency: (555) 987-6543
                </motion.a>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ──────────────────────────────────────────────── */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <motion.p
              className="text-xs text-white/20"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              © 2026 HealthCare Plus. All rights reserved.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center justify-center gap-5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {["Privacy Policy", "Terms of Service", "HIPAA Compliance", "Cookie Policy"].map(
                (item, i) => (
                  <a
                    key={i}
                    href="#"
                    className="text-xs text-white/20 hover:text-white/45 transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
