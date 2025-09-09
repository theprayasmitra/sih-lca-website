import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Lightbulb, Target, BarChart3 } from "lucide-react";

export function InsightsSection() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            AI-Powered Sustainability Insights
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover actionable insights that transform your manufacturing processes 
            and drive circular economy adoption through intelligent analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader className="text-center p-4 sm:p-6">
              <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <CardTitle className="text-base sm:text-lg">Performance Trends</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Track sustainability metrics over time and identify improvement opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-muted-foreground">Carbon Footprint</span>
                  <Badge variant="secondary" className="text-xs">-15%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-muted-foreground">Material Efficiency</span>
                  <Badge variant="secondary" className="text-xs">+23%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-muted-foreground">Energy Usage</span>
                  <Badge variant="secondary" className="text-xs">-8%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader className="text-center p-4 sm:p-6">
              <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                <Lightbulb className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <CardTitle className="text-base sm:text-lg">Smart Recommendations</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                AI-generated suggestions for optimizing your circular economy practices
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <div className="space-y-3">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs sm:text-sm font-medium">Switch to recycled materials</p>
                  <p className="text-xs text-muted-foreground">Potential 20% cost reduction</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs sm:text-sm font-medium">Implement waste sorting</p>
                  <p className="text-xs text-muted-foreground">Increase recycling by 35%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader className="text-center p-4 sm:p-6">
              <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                <Target className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <CardTitle className="text-base sm:text-lg">Goal Tracking</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Monitor progress towards your sustainability objectives and targets
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span>Net Zero by 2030</span>
                    <span>65%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span>Circular Materials</span>
                    <span>78%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-card border rounded-lg p-6 sm:p-8">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              Real-Time Analytics Dashboard
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground">
              Monitor your sustainability performance with live data and instant insights
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">2.4M</div>
              <div className="text-xs sm:text-sm text-muted-foreground">CO2 Saved (kg)</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">89%</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Material Recovery</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">156</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Processes Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">$2.1M</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Cost Savings</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
