import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, BarChart3 } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

export function HeroSection() {
  return (
    <section className="pt-24 pb-16 px-4 relative">
      {/* Semi-transparent overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit bg-background/80 backdrop-blur-sm">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered LCA Platform
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  AI-Driven Life Cycle
                </span>{" "}
                Assessment for{" "}
                <span className="text-accent">Circular Metallurgy</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Transform your metallurgy and mining operations with intelligent 
                sustainability insights. Compare conventional vs. circular pathways 
                and unlock actionable recommendations for enhanced circularity.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group">
                Start Assessment
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="professional" size="lg">
                <BarChart3 className="h-4 w-4" />
                View Demo
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center p-4 rounded-lg bg-background/60 backdrop-blur-sm border border-border/30">
                <div className="text-2xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground">Data Accuracy</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-background/60 backdrop-blur-sm border border-border/30">
                <div className="text-2xl font-bold text-secondary">40%</div>
                <div className="text-sm text-muted-foreground">Time Savings</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-background/60 backdrop-blur-sm border border-border/30">
                <div className="text-2xl font-bold text-accent">25%</div>
                <div className="text-sm text-muted-foreground">Impact Reduction</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative bg-gradient-card rounded-3xl p-1 shadow-strong">
              <img 
                src={heroImage} 
                alt="AI-driven sustainable metallurgy facility with circular processes"
                className="w-full h-auto rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}