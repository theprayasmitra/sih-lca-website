import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Recycle, BarChart3, FileText, Zap, Target } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Parameter Estimation",
    description: "Advanced machine learning models automatically estimate missing parameters and predict environmental indicators with 95% accuracy.",
    color: "text-primary"
  },
  {
    icon: Recycle,
    title: "Circular Flow Visualization",
    description: "Interactive diagrams showing circular opportunities alongside environmental impacts across your entire value chain.",
    color: "text-secondary"
  },
  {
    icon: BarChart3,
    title: "Pathway Comparison",
    description: "Side-by-side analysis of conventional vs. circular processing routes with detailed impact assessments.",
    color: "text-accent"
  },
  {
    icon: FileText,
    title: "Actionable Reports",
    description: "Generate comprehensive sustainability reports with specific recommendations for reducing impacts and enhancing circularity.",
    color: "text-primary"
  },
  {
    icon: Zap,
    title: "Real-time Analysis",
    description: "Instant insights and recommendations as you input process data, powered by advanced AI algorithms.",
    color: "text-secondary"
  },
  {
    icon: Target,
    title: "Expert-Level Insights",
    description: "Access sophisticated LCA expertise even with limited data or specialized knowledge in metallurgy.",
    color: "text-accent"
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">
            Intelligent Features for{" "}
            <span className="bg-gradient-secondary bg-clip-text text-transparent">
              Circular Excellence
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform combines cutting-edge AI with deep metallurgy expertise 
            to deliver unprecedented insights into sustainable manufacturing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-smooth hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}