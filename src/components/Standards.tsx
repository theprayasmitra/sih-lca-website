// components/sections/StandardsSection.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Globe, FileCheck2, Scale, BookOpenCheck, Landmark } from "lucide-react";

const standards = [
  {
    icon: ShieldCheck,
    title: "ISO 14040/14044 (LCA)",
    description: "Conform your LCA workflow to ISO standards for goal & scope, inventory, and impact assessment.",
    color: "text-primary",
  },
  {
    icon: FileCheck2,
    title: "ISO 14067 (Carbon Footprint)",
    description: "Quantify and report product carbon footprints with transparent assumptions.",
    color: "text-secondary",
  },
  {
    icon: Globe,
    title: "GHG Protocol",
    description: "Align Scope 1–3 accounting with international best practices.",
    color: "text-accent",
  },
  {
    icon: Scale,
    title: "PEF / PEFCR",
    description: "Support EU Product Environmental Footprint for comparable results.",
    color: "text-primary",
  },
  {
    icon: BookOpenCheck,
    title: "GRI & ESRS Mapping",
    description: "Map indicators to GRI/ESRS topics for audit-ready sustainability reports.",
    color: "text-secondary",
  },
  {
    icon: Landmark,
    title: "Assurance-Ready Outputs",
    description: "Generate outputs structured for external assurance and ESG disclosure.",
    color: "text-accent",
  },
];

export function StandardsSection() {
  return (
    <section id="standards" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">
            Built-in Compliance with{" "}
            <span className="bg-gradient-secondary bg-clip-text text-transparent">
              Global Standards
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay aligned with leading LCA, carbon accounting, and reporting frameworks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {standards.map((standard, index) => (
            <Card
              key={index}
              className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-smooth hover:-translate-y-1"
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <standard.icon className={`h-6 w-6 ${standard.color}`} />
                  </div>
                  <CardTitle className="text-lg">{standard.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {standard.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
