import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent } from "../components/ui/card";
import { toast } from "sonner";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  GlowOrb,
  RevealLine,
  AnimatedGradientText,
} from "../components/animated-elements";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["Main: (555) 123-4567", "Emergency: (555) 987-6543"],
      action: "Call us",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@healthcareplus.com", "support@healthcareplus.com"],
      action: "Email us",
    },
    {
      icon: MapPin,
      title: "Location",
      details: ["123 Medical Center Drive", "New York, NY 10001"],
      action: "Get directions",
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 8:00 AM - 8:00 PM", "Sat-Sun: 9:00 AM - 5:00 PM"],
      action: "View schedule",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-28 bg-[#0f0f0e] overflow-hidden">
        <GlowOrb
          className="w-[500px] h-[500px] opacity-[0.12]"
          style={{
            background: "radial-gradient(circle, rgba(60,100,180,1) 0%, transparent 70%)",
            top: "-20%",
            right: "5%",
          }}
          duration={14}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2 text-xs text-white/30 border border-white/10 rounded-full px-3 py-1">
                <Mail className="h-3 w-3" />
                Get in Touch
              </span>
            </motion.div>
            <h1 className="text-4xl sm:text-5xl text-white tracking-tight mb-4">
              <AnimatedGradientText fromColor="rgba(255,255,255,0.95)" toColor="rgba(255,255,255,0.35)">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
                  className="inline-block"
                >
                  We're Here to Help
                </motion.span>
              </AnimatedGradientText>
            </h1>
            <motion.p
              className="text-white/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Have questions or need assistance? Our team is here to help. Reach out to us anytime.
            </motion.p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Contact Info Cards */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" staggerDelay={0.08}>
            {contactInfo.map((info, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-foreground/15 transition-colors text-center"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="h-10 w-10 rounded-xl bg-foreground/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-foreground/8 transition-colors">
                    <info.icon className="h-5 w-5 text-foreground/50" />
                  </div>
                  <h3 className="text-foreground mb-3">{info.title}</h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-sm text-muted-foreground mb-1">{detail}</p>
                  ))}
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Card className="rounded-3xl border-border">
                <CardContent className="p-8">
                  <RevealLine>
                    <h2 className="text-2xl text-foreground tracking-tight mb-2">Send Us a Message</h2>
                  </RevealLine>
                  <FadeUp delay={0.1}>
                    <p className="text-muted-foreground mb-6 text-sm">
                      Fill out the form below and we'll respond within 24 hours.
                    </p>
                  </FadeUp>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name <span className="text-destructive">*</span></Label>
                      <Input id="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your full name" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email <span className="text-destructive">*</span></Label>
                        <Input id="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="your@email.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="(555) 123-4567" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject <span className="text-destructive">*</span></Label>
                      <Input id="subject" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} placeholder="How can we help?" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message <span className="text-destructive">*</span></Label>
                      <Textarea id="message" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Your message..." rows={5} />
                    </div>
                    <motion.button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm hover:bg-foreground/90 transition-colors"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </motion.button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="space-y-5"
            >
              <Card className="overflow-hidden rounded-3xl border-border">
                <div className="h-64 bg-gradient-to-br from-foreground/5 to-foreground/10 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-10 w-10 text-foreground/30 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">123 Medical Center Drive, NY</p>
                  </div>
                </div>
              </Card>

              <Card className="rounded-3xl border-destructive/20">
                <CardContent className="p-6">
                  <h3 className="text-foreground mb-2 flex items-center gap-2">
                    <Phone className="h-4 w-4 text-destructive" />
                    Emergency Services
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    For life-threatening emergencies, call 911 immediately or visit your nearest emergency room.
                  </p>
                  <p className="text-sm text-foreground">24/7 Emergency Line: (555) 987-6543</p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-border">
                <CardContent className="p-6">
                  <h3 className="text-foreground mb-2">Patient Support</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    For appointment scheduling, billing questions, or medical records, please contact our patient services team.
                  </p>
                  <motion.button
                    className="w-full py-2.5 rounded-full border border-border text-sm text-foreground/70 hover:border-foreground/20 hover:text-foreground transition-colors"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Visit Patient Portal
                  </motion.button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <RevealLine>
                <h2 className="text-3xl text-foreground tracking-tight">Frequently Asked Questions</h2>
              </RevealLine>
            </div>
            <StaggerContainer className="space-y-3" staggerDelay={0.08}>
              {[
                {
                  q: "What are your office hours?",
                  a: "We're open Monday-Friday from 8:00 AM to 8:00 PM, and Saturday-Sunday from 9:00 AM to 5:00 PM. Emergency services are available 24/7.",
                },
                {
                  q: "Do you accept insurance?",
                  a: "Yes, we accept most major insurance plans. Please contact our billing department to verify your specific coverage.",
                },
                {
                  q: "How do I access my medical records?",
                  a: "You can access your medical records through our secure patient portal. If you need assistance, our support team is happy to help.",
                },
              ].map((faq, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="p-6 rounded-2xl bg-card border border-border hover:border-foreground/15 transition-colors"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-foreground mb-2">{faq.q}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>
    </div>
  );
}