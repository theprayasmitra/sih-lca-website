import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Upload, Brain, BarChart3, Download } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Input Process Data",
    description: "Upload your production details, raw materials, energy consumption, and transport data. Our system accepts partial datasets.",
    color: "border-primary/20 bg-primary/5"
  },
  {
    step: "02", 
    icon: Brain,
    title: "AI Analysis & Prediction",
    description: "Advanced ML models analyze your data, estimate missing parameters, and predict environmental and circularity indicators.",
    color: "border-secondary/20 bg-secondary/5"
  },
  {
    step: "03",
    icon: BarChart3,
    title: "Visualize & Compare",
    description: "Explore interactive visualizations comparing conventional and circular pathways across your entire value chain.",
    color: "border-accent/20 bg-accent/5"
  },
  {
    step: "04",
    icon: Download,
    title: "Generate Reports",
    description: "Receive actionable insights and recommendations for reducing environmental impact and enhancing circular practices.",
    color: "border-primary/20 bg-primary/5"
  }
];

export function ProcessSection() {
  return (
    <section id="process" className="py-16 sm:py-20 lg:py-24 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-3 sm:mb-4">
            Simple Process,{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Powerful Results
            </span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Get started with our intuitive 4-step process designed for both 
            metallurgy experts and sustainability professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className={`${step.color} border-2 hover:shadow-medium transition-smooth hover:-translate-y-1`}>
                <CardHeader className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-xl sm:text-2xl font-bold text-muted-foreground/50">
                      {step.step}
                    </div>
                    <div className="p-2 bg-background rounded-lg shadow-soft">
                      <step.icon className="h-5 w-5 sm:h-6 sm:w-6 text-foreground" />
                    </div>
                  </div>
                  <CardTitle className="text-base sm:text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0">
                  <CardDescription className="text-sm sm:text-base leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
              
              {index < steps.length - 1 && (
                <div className="hidden xl:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <Button variant="cta" size="lg" className="group w-full sm:w-auto">
            Start Your Assessment
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}