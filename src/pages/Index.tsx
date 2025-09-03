import { HeroSection } from "@/components/HeroSection";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Lightbulb, Settings, FileText } from "lucide-react";
import DotGrid from "@/components/DotGrid";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Interactive DotGrid Background */}
      <div className="absolute inset-0 z-0">
        <DotGrid 
          dotSize={12}
          gap={40}
          baseColor="#3b82f6"
          activeColor="#1d4ed8"
          proximity={120}
          speedTrigger={80}
          shockRadius={200}
          shockStrength={8}
          maxSpeed={3000}
          resistance={600}
          returnDuration={1.2}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <main>
          <HeroSection />
          
          {/* Navigation Section */}
          <section className="py-20 bg-gradient-to-b from-background/80 via-background/90 to-muted/20 backdrop-blur-sm">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Explore Our Platform
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Discover the comprehensive tools and insights that drive sustainable manufacturing 
                  and circular economy adoption.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="group hover:shadow-lg transition-all duration-300 bg-background/80 backdrop-blur-sm border-border/50">
                  <CardHeader className="text-center">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Settings className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Features</CardTitle>
                    <CardDescription>
                      Explore our AI-powered sustainability features
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Link to="/features">
                      <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all duration-300 bg-background/80 backdrop-blur-sm border-border/50">
                  <CardHeader className="text-center">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <BarChart3 className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Process</CardTitle>
                    <CardDescription>
                      Understand our streamlined workflow
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Link to="/process">
                      <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all duration-300 bg-background/80 backdrop-blur-sm border-border/50">
                  <CardHeader className="text-center">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Lightbulb className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Insights</CardTitle>
                    <CardDescription>
                      Get AI-powered sustainability insights
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Link to="/insights">
                      <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all duration-300 bg-background/80 backdrop-blur-sm border-border/50">
                  <CardHeader className="text-center">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Reports</CardTitle>
                    <CardDescription>
                      Generate comprehensive sustainability reports
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Link to="/reports">
                      <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
