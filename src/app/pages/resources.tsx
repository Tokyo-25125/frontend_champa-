import { motion } from "motion/react";
import {
  FileText,
  Video,
  BookOpen,
  Download,
  ExternalLink,
  Search,
  Sparkles,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  GlowOrb,
  RevealLine,
  AnimatedGradientText,
  HoverLift,
} from "../components/animated-elements";
import { Link } from "react-router";
import { useState } from "react";

export function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const articles = [
    {
      category: "Wellness",
      title: "10 Tips for a Healthier Lifestyle",
      description:
        "Simple, evidence-based strategies to improve your overall health and well-being.",
      readTime: "5 min read",
    },
    {
      category: "Prevention",
      title: "Understanding Preventive Care",
      description:
        "Learn about important screenings and checkups that can help catch health issues early.",
      readTime: "7 min read",
    },
    {
      category: "Nutrition",
      title: "Heart-Healthy Eating Guide",
      description:
        "Nutritional tips and meal ideas to support cardiovascular health.",
      readTime: "6 min read",
    },
    {
      category: "Mental Health",
      title: "Managing Stress and Anxiety",
      description:
        "Practical techniques for coping with stress and maintaining mental wellness.",
      readTime: "8 min read",
    },
    {
      category: "Chronic Care",
      title: "Living with Diabetes",
      description:
        "A comprehensive guide to diabetes management and lifestyle modifications.",
      readTime: "10 min read",
    },
    {
      category: "Fitness",
      title: "Exercise for Every Age",
      description:
        "Age-appropriate physical activity recommendations for optimal health.",
      readTime: "6 min read",
    },
  ];

  const videos = [
    {
      title: "How to Use the Patient Portal",
      duration: "3:45",
      description:
        "A step-by-step guide to accessing your medical records and communicating with your care team.",
    },
    {
      title: "Preparing for Your Appointment",
      duration: "4:20",
      description:
        "Tips on what to bring and questions to ask during your healthcare visit.",
    },
    {
      title: "Understanding Your Lab Results",
      duration: "5:15",
      description:
        "Learn how to interpret common laboratory tests and what they mean for your health.",
    },
  ];

  const downloads = [
    { title: "New Patient Registration Form", type: "PDF", size: "125 KB" },
    { title: "Insurance Information Guide", type: "PDF", size: "240 KB" },
    { title: "HIPAA Privacy Policy", type: "PDF", size: "180 KB" },
    { title: "Medical Records Request Form", type: "PDF", size: "95 KB" },
  ];

  const faqs = [
    {
      question: "How do I schedule an appointment?",
      answer:
        "You can schedule an appointment online through our booking system, call our office, or use the patient portal.",
    },
    {
      question: "What insurance plans do you accept?",
      answer:
        "We accept most major insurance plans. Please contact our billing department to verify your specific coverage.",
    },
    {
      question: "Can I access my medical records online?",
      answer:
        "Yes, all patients have access to their medical records through our secure patient portal.",
    },
    {
      question: "What should I bring to my first appointment?",
      answer:
        "Please bring a valid ID, insurance card, list of current medications, and any relevant medical records.",
    },
    {
      question: "Do you offer telemedicine services?",
      answer:
        "Yes, we offer virtual consultations for many types of appointments. Ask about telemedicine when booking.",
    },
    {
      question: "What are your hours of operation?",
      answer:
        "We're open Monday-Friday from 8:00 AM to 8:00 PM, and Saturday-Sunday from 9:00 AM to 5:00 PM.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* ── Hero Section (Dark) ─────────────────────────────────────── */}
      <section className="relative py-28 bg-[#0f0f0e] overflow-hidden">
        <GlowOrb
          className="w-[600px] h-[600px] opacity-[0.14]"
          style={{
            background:
              "radial-gradient(circle, rgba(100,80,180,1) 0%, transparent 70%)",
            top: "-25%",
            right: "-5%",
          }}
          duration={14}
        />
        <GlowOrb
          className="w-[400px] h-[400px] opacity-[0.08]"
          style={{
            background:
              "radial-gradient(circle, rgba(60,160,120,1) 0%, transparent 70%)",
            bottom: "5%",
            left: "-5%",
          }}
          duration={12}
          delay={2}
        />

        {/* Subtle grid overlay */}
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
                <BookOpen className="h-3 w-3" />
                Knowledge Center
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
                Patient{" "}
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
                  Resources
                </motion.span>
              </AnimatedGradientText>
            </h1>

            <motion.p
              className="text-white/50 text-lg mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Access helpful information, educational materials, and tools to
              support your health journey.
            </motion.p>

            {/* Search */}
            <motion.div
              className="relative max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
            >
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/30" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/25 backdrop-blur-sm transition-colors"
              />
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Tabbed Content ─────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="articles" className="w-full">
            <FadeUp>
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
                <TabsTrigger value="articles">Articles</TabsTrigger>
                <TabsTrigger value="videos">Videos</TabsTrigger>
                <TabsTrigger value="downloads">Downloads</TabsTrigger>
              </TabsList>
            </FadeUp>

            {/* Articles Tab */}
            <TabsContent value="articles" className="space-y-8">
              <StaggerContainer
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                staggerDelay={0.08}
              >
                {articles.map((article, index) => (
                  <StaggerItem key={index}>
                    <motion.div
                      className="group h-full"
                      whileHover={{ y: -5 }}
                      transition={{
                        duration: 0.25,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    >
                      <Card className="h-full border-border hover:border-foreground/15 transition-colors cursor-pointer">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs px-2.5 py-1 rounded-full bg-foreground/5 text-foreground/60">
                              {article.category}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {article.readTime}
                            </span>
                          </div>
                          <h3 className="text-foreground mb-2 group-hover:text-foreground/80 transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                            {article.description}
                          </p>
                          <div className="flex items-center text-sm text-foreground/50 group-hover:text-foreground/70 transition-colors">
                            Read more
                            <ExternalLink className="ml-2 h-3.5 w-3.5" />
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </TabsContent>

            {/* Videos Tab */}
            <TabsContent value="videos" className="space-y-8">
              <StaggerContainer
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                staggerDelay={0.08}
              >
                {videos.map((video, index) => (
                  <StaggerItem key={index}>
                    <motion.div
                      className="group h-full"
                      whileHover={{ y: -5 }}
                      transition={{
                        duration: 0.25,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    >
                      <Card className="h-full border-border hover:border-foreground/15 transition-colors cursor-pointer overflow-hidden">
                        <div className="relative h-48 bg-[#0f0f0e] flex items-center justify-center overflow-hidden">
                          <GlowOrb
                            className="w-[200px] h-[200px] opacity-[0.2]"
                            style={{
                              background:
                                "radial-gradient(circle, rgba(100,80,180,0.8) 0%, transparent 70%)",
                              top: "10%",
                              left: "20%",
                            }}
                            duration={8}
                          />
                          <motion.div
                            className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center relative z-10"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.25 }}
                          >
                            <Video className="h-7 w-7 text-white/70" />
                          </motion.div>
                          <div className="absolute bottom-3 right-3 bg-black/60 text-white/70 text-xs px-2 py-1 rounded backdrop-blur-sm">
                            {video.duration}
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <h3 className="text-foreground mb-2 group-hover:text-foreground/80 transition-colors">
                            {video.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {video.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </TabsContent>

            {/* Downloads Tab */}
            <TabsContent value="downloads" className="space-y-8">
              <div className="max-w-3xl mx-auto">
                <StaggerContainer className="space-y-3" staggerDelay={0.08}>
                  {downloads.map((download, index) => (
                    <StaggerItem key={index}>
                      <motion.div
                        className="group"
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Card className="border-border hover:border-foreground/15 transition-colors">
                          <CardContent className="p-5">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="h-11 w-11 rounded-xl bg-foreground/5 flex items-center justify-center flex-shrink-0 group-hover:bg-foreground/8 transition-colors">
                                  <FileText className="h-5 w-5 text-foreground/50" />
                                </div>
                                <div>
                                  <h3 className="text-foreground text-sm">
                                    {download.title}
                                  </h3>
                                  <p className="text-xs text-muted-foreground">
                                    {download.type} &middot; {download.size}
                                  </p>
                                </div>
                              </div>
                              <motion.button
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm text-foreground/60 hover:border-foreground/20 hover:text-foreground transition-colors"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <Download className="h-3.5 w-3.5" />
                                Download
                              </motion.button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* ── FAQ Section ─────────────────────────────────────────────── */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <FadeUp>
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border/50 rounded-full px-3 py-1 mb-4">
                  <HelpCircle className="h-3 w-3" />
                  Common questions
                </span>
              </FadeUp>
              <RevealLine>
                <h2 className="text-3xl sm:text-4xl text-foreground tracking-tight mb-4">
                  Frequently Asked Questions
                </h2>
              </RevealLine>
              <FadeUp delay={0.15}>
                <p className="text-muted-foreground">
                  Find answers to common questions about our services and
                  policies.
                </p>
              </FadeUp>
            </div>

            <StaggerContainer
              className="grid sm:grid-cols-2 gap-4"
              staggerDelay={0.07}
            >
              {faqs.map((faq, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="group p-6 rounded-2xl bg-card border border-border hover:border-foreground/15 transition-colors h-full"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25 }}
                  >
                    <h3 className="text-foreground mb-2">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <FadeUp delay={0.3}>
              <div className="text-center mt-12">
                <p className="text-muted-foreground text-sm mb-4">
                  Can't find what you're looking for?
                </p>
                <Link to="/contact">
                  <motion.button
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-border text-sm text-foreground/70 hover:border-foreground/20 hover:text-foreground transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Contact Support
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.button>
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Additional Resources (Dark) ─────────────────────────────── */}
      <section className="py-24 bg-[#0f0f0e] relative overflow-hidden">
        <GlowOrb
          className="w-[500px] h-[500px] opacity-[0.08]"
          style={{
            background:
              "radial-gradient(circle, rgba(100,80,180,1) 0%, transparent 70%)",
            top: "10%",
            right: "-5%",
          }}
          duration={16}
          delay={1}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs text-white/30 border border-white/10 rounded-full px-3 py-1 mb-4">
                <Sparkles className="h-3 w-3" />
                Explore more
              </span>
            </FadeUp>
            <RevealLine>
              <h2 className="text-3xl sm:text-4xl text-white tracking-tight mb-4">
                Additional Resources
              </h2>
            </RevealLine>
            <FadeUp delay={0.15}>
              <p className="text-white/40 max-w-lg mx-auto">
                Dive deeper into our health library, webinars, and patient
                forms.
              </p>
            </FadeUp>
          </div>

          <StaggerContainer
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            staggerDelay={0.1}
          >
            {[
              {
                icon: BookOpen,
                title: "Health Library",
                description:
                  "Browse our comprehensive collection of health information and medical conditions.",
              },
              {
                icon: Video,
                title: "Webinar Series",
                description:
                  "Join our live educational sessions with healthcare experts on various topics.",
              },
              {
                icon: FileText,
                title: "Patient Forms",
                description:
                  "Access all necessary forms for your appointments and medical records.",
              },
            ].map((resource, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="group p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm hover:bg-white/[0.06] hover:border-white/[0.15] transition-colors text-center"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/10 transition-colors">
                    <resource.icon className="h-6 w-6 text-white/40" />
                  </div>
                  <h3 className="text-white mb-2">{resource.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed mb-4">
                    {resource.description}
                  </p>
                  <motion.button
                    className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white/80 transition-colors"
                    whileHover={{ x: 3 }}
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.button>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
