import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  FileText,
  CheckCircle,
  ArrowRight,
  Shield,
  Sparkles,
} from "lucide-react";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { toast } from "sonner";
import {
  GlowOrb,
  FadeUp,
  RevealLine,
  AnimatedGradientText,
  StaggerContainer,
  StaggerItem,
  GlassCard,
} from "../components/animated-elements";

export function BookAppointmentPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    service: "",
    provider: "",
    reason: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast.success("Appointment request submitted successfully!");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col">
        {/* Success Hero */}
        <section className="relative min-h-[80vh] flex items-center justify-center bg-[#0f0f0e] overflow-hidden">
          <GlowOrb
            className="w-[500px] h-[500px] opacity-[0.15]"
            style={{
              background:
                "radial-gradient(circle, rgba(80,160,120,1) 0%, transparent 70%)",
              top: "-10%",
              right: "10%",
            }}
            duration={12}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
          >
            <div className="max-w-2xl mx-auto text-center">
              <motion.div
                className="h-20 w-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                <CheckCircle className="h-10 w-10 text-emerald-400" />
              </motion.div>

              <motion.h2
                className="text-3xl sm:text-4xl text-white tracking-tight mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <AnimatedGradientText
                  fromColor="rgba(255,255,255,0.95)"
                  toColor="rgba(255,255,255,0.5)"
                >
                  Appointment Requested!
                </AnimatedGradientText>
              </motion.h2>

              <motion.p
                className="text-white/45 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
              >
                Thank you for choosing HealthCare Plus. We've received your
                appointment request and will contact you within 24 hours to
                confirm your details.
              </motion.p>

              {formData.email && (
                <motion.div
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.55 }}
                >
                  <Mail className="h-4 w-4 text-white/30" />
                  <span className="text-sm text-white/50">
                    Confirmation sent to{" "}
                  </span>
                  <span className="text-sm text-white/80">
                    {formData.email}
                  </span>
                </motion.div>
              )}

              <motion.div
                className="flex flex-col sm:flex-row gap-3 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65 }}
              >
                <motion.button
                  onClick={() => setIsSubmitted(false)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f0f0e] text-sm font-medium hover:bg-white/90 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Another Appointment
                </motion.button>
                <Link to="/">
                  <motion.button
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 text-white/70 text-sm hover:border-white/30 hover:text-white transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Return to Home
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* ── Hero Section (Dark) ─────────────────────────────────────── */}
      <section className="relative py-28 bg-[#0f0f0e] overflow-hidden">
        <GlowOrb
          className="w-[600px] h-[600px] opacity-[0.14]"
          style={{
            background:
              "radial-gradient(circle, rgba(180,120,60,1) 0%, transparent 70%)",
            top: "-25%",
            right: "-5%",
          }}
          duration={14}
        />
        <GlowOrb
          className="w-[400px] h-[400px] opacity-[0.08]"
          style={{
            background:
              "radial-gradient(circle, rgba(60,100,180,1) 0%, transparent 70%)",
            bottom: "5%",
            left: "-5%",
          }}
          duration={12}
          delay={2}
        />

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
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2 text-xs text-white/30 border border-white/10 rounded-full px-3 py-1">
                <Calendar className="h-3 w-3" />
                Schedule a Visit
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-6">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.2,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="inline-block"
              >
                Book an{" "}
              </motion.span>
              <AnimatedGradientText
                fromColor="rgba(255,255,255,0.95)"
                toColor="rgba(255,255,255,0.35)"
              >
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.35,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                  className="inline-block"
                >
                  Appointment
                </motion.span>
              </AnimatedGradientText>
            </h1>

            <motion.p
              className="text-white/50 text-lg mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Fill out the form below and we'll get back to you shortly to
              confirm your appointment.
            </motion.p>

            {/* Quick trust indicators */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
            >
              {[
                { icon: Clock, text: "Responds within 24h" },
                { icon: Shield, text: "HIPAA Compliant" },
                { icon: CheckCircle, text: "No booking fees" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-white/30 text-sm"
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.text}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Appointment Form ───────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="rounded-3xl border border-border bg-card p-8 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <FadeUp>
                    <h3 className="flex items-center gap-2 text-foreground mb-5">
                      <div className="h-8 w-8 rounded-lg bg-foreground/5 flex items-center justify-center">
                        <User className="h-4 w-4 text-foreground/50" />
                      </div>
                      Personal Information
                    </h3>
                  </FadeUp>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">
                        First Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="firstName"
                        required
                        value={formData.firstName}
                        onChange={(e) =>
                          handleChange("firstName", e.target.value)
                        }
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">
                        Last Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="lastName"
                        required
                        value={formData.lastName}
                        onChange={(e) =>
                          handleChange("lastName", e.target.value)
                        }
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <FadeUp>
                    <h3 className="flex items-center gap-2 text-foreground mb-5">
                      <div className="h-8 w-8 rounded-lg bg-foreground/5 flex items-center justify-center">
                        <Mail className="h-4 w-4 text-foreground/50" />
                      </div>
                      Contact Information
                    </h3>
                  </FadeUp>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="john.doe@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        Phone Number{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div>
                  <FadeUp>
                    <h3 className="flex items-center gap-2 text-foreground mb-5">
                      <div className="h-8 w-8 rounded-lg bg-foreground/5 flex items-center justify-center">
                        <Calendar className="h-4 w-4 text-foreground/50" />
                      </div>
                      Appointment Details
                    </h3>
                  </FadeUp>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">
                        Preferred Date{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">
                        Preferred Time{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={formData.time}
                        onValueChange={(value) => handleChange("time", value)}
                        required
                      >
                        <SelectTrigger id="time">
                          <SelectValue placeholder="Select a time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="09:00">9:00 AM</SelectItem>
                          <SelectItem value="10:00">10:00 AM</SelectItem>
                          <SelectItem value="11:00">11:00 AM</SelectItem>
                          <SelectItem value="13:00">1:00 PM</SelectItem>
                          <SelectItem value="14:00">2:00 PM</SelectItem>
                          <SelectItem value="15:00">3:00 PM</SelectItem>
                          <SelectItem value="16:00">4:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="service">
                      Service Type <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => handleChange("service", value)}
                      required
                    >
                      <SelectTrigger id="service">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="primary-care">
                          Primary Care
                        </SelectItem>
                        <SelectItem value="telemedicine">
                          Telemedicine
                        </SelectItem>
                        <SelectItem value="cardiology">Cardiology</SelectItem>
                        <SelectItem value="neurology">Neurology</SelectItem>
                        <SelectItem value="orthopedics">Orthopedics</SelectItem>
                        <SelectItem value="pediatrics">Pediatrics</SelectItem>
                        <SelectItem value="dermatology">Dermatology</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="provider">
                      Healthcare Provider (Optional)
                    </Label>
                    <Select
                      value={formData.provider}
                      onValueChange={(value) =>
                        handleChange("provider", value)
                      }
                    >
                      <SelectTrigger id="provider">
                        <SelectValue placeholder="No preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No Preference</SelectItem>
                        <SelectItem value="dr-smith">
                          Dr. Sarah Smith
                        </SelectItem>
                        <SelectItem value="dr-johnson">
                          Dr. Michael Johnson
                        </SelectItem>
                        <SelectItem value="dr-williams">
                          Dr. Emily Williams
                        </SelectItem>
                        <SelectItem value="dr-brown">
                          Dr. James Brown
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Reason for Visit */}
                <div className="space-y-2">
                  <Label htmlFor="reason">
                    Reason for Visit{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="reason"
                    required
                    value={formData.reason}
                    onChange={(e) => handleChange("reason", e.target.value)}
                    placeholder="Please briefly describe the reason for your visit..."
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">
                    This information helps us prepare for your appointment and
                    assign the right healthcare provider.
                  </p>
                </div>

                {/* Privacy Notice */}
                <div className="p-5 rounded-2xl bg-foreground/[0.02] border border-border">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-foreground/30 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">
                        Privacy Notice:
                      </strong>{" "}
                      Your information is protected under HIPAA regulations. We
                      will only use your data to provide healthcare services and
                      will never share it without your consent.
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-foreground text-background text-sm hover:bg-foreground/90 transition-colors group"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Submit Appointment Request
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => window.history.back()}
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-border text-sm text-foreground/70 hover:border-foreground/20 hover:text-foreground transition-colors"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Cancel
                  </motion.button>
                </div>
              </form>
            </div>

            {/* Help Section */}
            <FadeUp delay={0.2}>
              <div className="mt-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Need help booking an appointment?{" "}
                  <a
                    href="tel:5551234567"
                    className="text-foreground/70 hover:text-foreground transition-colors"
                  >
                    Call us at (555) 123-4567
                  </a>{" "}
                  or{" "}
                  <Link
                    to="/contact"
                    className="text-foreground/70 hover:text-foreground transition-colors"
                  >
                    contact us online
                  </Link>
                  .
                </p>
              </div>
            </FadeUp>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
