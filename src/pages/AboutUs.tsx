import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import {
  CheckCircle,
  Zap,
  Shield,
  TrendingUp,
  ArrowRight,
  Target,
  Award,
  Lock,
} from "lucide-react";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-6">
        <BackButton fallbackPath="/" />
      </div>

      {/* Hero Section */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center rounded-full border bg-background/60 px-4 py-2 text-sm font-medium text-foreground/80 backdrop-blur-sm mb-6">
              <Zap className="mr-2 h-4 w-4 text-logo-teal" />
              About SkillGo
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-br from-logo-teal to-logo-blue bg-clip-text text-transparent">
                Proving Your AI Fluency
              </span>
              <br />
              <span className="text-foreground">in a Skills-First Economy</span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-8 leading-relaxed">
              SkillGo transforms how the world recognizes talent. We bridge the gap between degrees and demonstrated ability by turning your real-world AI tool usage into verified evidence that recruiters and employers can trust.
            </p>

            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white border-none px-8 py-6 text-base font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
            >
              <Link to="/signin" className="flex items-center">
                Get Verified Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* The Problem We Solve */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              The AI Fluency Gap
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-lg bg-red-50/50 border border-red-200/30 dark:bg-red-950/20 dark:border-red-800/30">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">❌</div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">The Problem</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      Traditional degrees measure what you studied and what you memorized. In an AI-driven economy, this only tells half the story. Employers are facing a "Skills Mismatch" because they can see your foundation, but they can't verify your technical depth or your ability to apply it using AI tools.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-lg bg-green-50/50 border border-green-200/30 dark:bg-green-950/20 dark:border-green-800/30">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">✅</div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Our Solution</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      SkillGo doesn't replace the education system; it aligns it with the modern economy. We complement your academic background by verifying how you actually apply that knowledge using AI.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              What We Stand For
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 bg-background shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-logo-teal/20 to-logo-teal/40 mb-6">
                    <CheckCircle className="h-8 w-8 text-logo-teal" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Evidence Over Claims</h3>
                  <p className="text-foreground/70">
                    We believe in verified proof, not credentials. Your actual work proves your competence better than any degree.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 bg-background shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-logo-blue/20 to-logo-blue/40 mb-6">
                    <Zap className="h-8 w-8 text-logo-blue" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Real-Time Verification</h3>
                  <p className="text-foreground/70">
                    Your skills are verified through actual tool usage—GitHub commits, automation workflows, content creation. No assumptions, no tests.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 bg-background shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-cyber-blue/20 to-cyber-blue/40 mb-6">
                    <Lock className="h-8 w-8 text-cyber-blue" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Privacy & Control</h3>
                  <p className="text-foreground/70">
                    You control what evidence is shared. Your data is yours. We audit patterns, not content.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 bg-background shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-electric-teal/20 to-electric-teal/40 mb-6">
                    <TrendingUp className="h-8 w-8 text-electric-teal" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Always Evolving</h3>
                  <p className="text-foreground/70">
                    As AI evolves, your profile evolves with it. Your Living CV stays current, reflecting your latest capabilities.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gradient-to-br from-logo-teal/5 to-logo-blue/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-logo-teal/20 to-logo-teal/40 mb-6">
                <Target className="h-7 w-7 text-logo-teal" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-logo-teal">
                Our Mission
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                To bridge the AI fluency gap by turning real-world tool usage into trusted, verifiable evidence. We empower individuals to prove their technical depth and give recruiters the signal they need to identify true talent.
              </p>
            </div>

            <div>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-logo-blue/20 to-logo-blue/40 mb-6">
                <Award className="h-7 w-7 text-logo-blue" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-logo-blue">
                Our Vision
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                A skills-first economy where degrees matter less than demonstrated ability. Where every person can build a Living CV that proves exactly what they can do. Where AI fluency is no longer a claim, but verified evidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why SkillGo */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8 text-foreground">
              The Future of Proof
            </h2>
            <p className="text-lg text-foreground/70 mb-12 leading-relaxed">
              In a world where AI is the operating system of the economy, skill proof matters more than education pedigree. SkillGo makes it simple for anyone to demonstrate their real AI competence to the world.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-logo-teal mb-2">Real</div>
                <p className="text-foreground/70">Proof from actual work, not tests</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-logo-blue mb-2">Verified</div>
                <p className="text-foreground/70">Audited by SkillGo, trusted by employers</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-cyber-blue mb-2">Living</div>
                <p className="text-foreground/70">Updates as you grow and learn</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ready to Get Verified?
            </h2>
            <p className="text-lg text-foreground/70 mb-8">
              Stop claiming AI fluency. Start proving it. Your Living CV awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white border-none px-8 py-6 text-base font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
              >
                <Link to="/signin" className="flex items-center">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-logo-blue text-logo-blue hover:bg-logo-blue/10 px-8 py-6 text-base font-semibold hover:scale-105 transition-all duration-300"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
