import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowRight, Check, Github, Zap, BarChart3 } from "lucide-react";

const Index = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-logo-teal/10 via-logo-blue/5 to-cyber-blue/8" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.border)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.border)_1px,transparent_1px)] bg-[size:6rem_4rem] opacity-10" />

        <div className="container relative mx-auto px-4 sm:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 sm:mb-6">
              <span className="block mb-2">SkillGo:</span>
              <span className="bg-gradient-to-br from-logo-teal to-logo-blue bg-clip-text text-transparent">
                The Evidence Economy
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg sm:text-xl text-foreground/90 mb-8 leading-relaxed px-4 sm:px-0">
              Degrees are static. AI is moving. <span className="font-semibold">Prove you're keeping up.</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-8">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white px-8 py-6 text-base font-bold shadow-lg w-full sm:w-auto"
              >
                <Link to={user ? "/train-your-twin-app" : "/signin"} className="flex items-center justify-center">
                  {user ? "Go to Dashboard" : "Get Verified Now"}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The AI Fluency Gap Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-8">
              The AI Fluency Gap
            </h2>
            
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              AI is no longer a "future" skill—it is the current operating system of the global economy. But while everyone claims AI fluency, few can prove execution.
            </p>

            <div className="bg-gradient-to-br from-logo-teal/5 to-logo-blue/5 border border-logo-teal/20 rounded-lg p-6 sm:p-8">
              <p className="text-base sm:text-lg text-foreground font-semibold mb-4">
                SkillGo bridges the "skills mismatch" by turning your real-world usage of AI tools into <span className="text-logo-teal">Verified Evidence</span>.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                We provide the trusted signal recruiters need to see your technical depth and analytical precision in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real-World Verification Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-logo-teal/5 to-logo-blue/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-16">
              Real-World Verification
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Work */}
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 relative">
                  <div className="w-full h-full bg-gradient-to-br from-logo-teal to-logo-blue rounded-full flex items-center justify-center shadow-lg">
                    <Github className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Work</h3>
                <p className="text-foreground/70">
                  Use your external tools—GitHub, Zapier, Lovable, or Descript.
                </p>
              </div>

              {/* Verify */}
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 relative">
                  <div className="w-full h-full bg-gradient-to-br from-logo-blue to-cyber-blue rounded-full flex items-center justify-center shadow-lg">
                    <Check className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Verify</h3>
                <p className="text-foreground/70">
                  SkillGo audits your usage patterns and reasoning. No assumptions, no tests.
                </p>
              </div>

              {/* Sync */}
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 relative">
                  <div className="w-full h-full bg-gradient-to-br from-cyber-blue to-electric-teal rounded-full flex items-center justify-center shadow-lg">
                    <Zap className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Sync</h3>
                <p className="text-foreground/70">
                  Your Living CV updates as you master new technologies.
                </p>
              </div>

              {/* Stand Out */}
              <div className="text-center md:col-start-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 relative">
                  <div className="w-full h-full bg-gradient-to-br from-electric-teal to-logo-teal rounded-full flex items-center justify-center shadow-lg">
                    <BarChart3 className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Stand Out</h3>
                <p className="text-foreground/70">
                  Feed a "Trusted Signal" directly to LinkedIn and employers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-4">
              Choose Your Level
            </h2>
            <p className="text-center text-foreground/70 mb-12">
              Pick the plan that fits your journey
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto">
              {/* Self Paced */}
              <Card className="border-2 border-logo-teal/30 hover:border-logo-teal/60 transition-all duration-300 shadow-lg overflow-hidden flex flex-col h-full">
                <CardContent className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">Self Paced</h3>
                    <div className="mb-2">
                      <span className="text-4xl font-bold text-logo-teal">KES 1,700</span>
                    </div>
                    <span className="text-sm text-foreground/70 inline-block">(One-time)</span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    <li className="flex items-start gap-3">
                      <span className="text-logo-teal font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-foreground/90">Skill Digitization</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-logo-teal font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-foreground/90">Live Proficiency Analytics</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-logo-teal font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-foreground/90">Verified Evidence</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-logo-teal font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-foreground/90">LinkedIn Sync</span>
                    </li>
                  </ul>

                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white font-bold"
                  >
                    <Link to={user ? "/train-your-twin-app" : "/signin"}>Get Started</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Career Coach */}
              <Card className="border-2 border-logo-blue/30 hover:border-logo-blue/60 transition-all duration-300 shadow-lg overflow-hidden flex flex-col h-full">
                <CardContent className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">Career Coach</h3>
                    <span className="inline-block text-sm font-semibold text-logo-blue bg-logo-blue/10 px-3 py-1 rounded-full">
                      Monthly Subscription
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    <li className="flex items-start gap-3">
                      <span className="text-logo-blue font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-foreground/90">Everything in Self Paced</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-logo-blue font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-foreground/90">1-on-1 Career Coaching</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-logo-blue font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-foreground/90">Skill Gap Analysis</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-logo-blue font-bold flex-shrink-0 mt-1">✓</span>
                      <span className="text-foreground/90">Priority Support</span>
                    </li>
                  </ul>

                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-logo-blue to-cyber-blue hover:from-logo-blue/90 hover:to-cyber-blue/90 text-white font-bold"
                  >
                    <Link to={user ? "/train-your-twin-app" : "/signin"}>Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Your Living CV Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-logo-teal/5 to-logo-blue/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12">
              Your Living CV
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-logo-teal/20">
                    <Check className="h-6 w-6 text-logo-teal" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Beyond Pedigree
                  </h3>
                  <p className="text-foreground/70">
                    Stop relying on where you went to school. Show what you can build.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-logo-blue/20">
                    <Check className="h-6 w-6 text-logo-blue" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Usage-Based
                  </h3>
                  <p className="text-foreground/70">
                    Proof based on how you actually use products, not what you say you do.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-cyber-blue/20">
                    <Check className="h-6 w-6 text-cyber-blue" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Always Current
                  </h3>
                  <p className="text-foreground/70">
                    As AI evolves, your SkillGo profile evolves with it.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white px-8 py-6 text-base font-bold"
              >
                <Link to={user ? "/train-your-twin-app" : "/signin"} className="flex items-center justify-center">
                  Get Your Living CV — KES 1,699 Enrollment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-foreground/10 py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-foreground font-semibold mb-4">© 2026 SkillGo.</p>
              <p className="text-foreground/70 mb-6">Verified AI proficiency for the skills-first economy.</p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link to="/company/about" className="text-foreground/70 hover:text-foreground transition-colors">
                About
              </Link>
              <span className="text-foreground/30">|</span>
              <Link to="/privacy" className="text-foreground/70 hover:text-foreground transition-colors">
                Privacy
              </Link>
              <span className="text-foreground/30">|</span>
              <Link to="/terms" className="text-foreground/70 hover:text-foreground transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
