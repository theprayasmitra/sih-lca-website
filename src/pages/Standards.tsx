import { Breadcrumb } from "@/components/Breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Footer } from "@/components/Footer";

const standards = [
  {
    title: "ISO 14040 & 14044",
    description:
      "Defines the principles and framework for Life Cycle Assessment (LCA), including goal definition, scope, inventory analysis, and interpretation.",
  },
  {
    title: "ISO 14067",
    description:
      "Provides requirements and guidelines for quantifying and reporting the carbon footprint of products (CFP).",
  },
  {
    title: "UNEP/SETAC Guidelines",
    description:
      "International guidelines for applying LCA in metallurgy and mining, with focus on sustainability and circular economy.",
  },
  {
    title: "Bureau of Indian Standards (BIS)",
    description:
      "National standards for environmental management, mining safety, and sustainability reporting in India.",
  },
  {
    title: "GHG Protocol",
    description:
      "Framework for measuring greenhouse gas emissions across Scope 1 (direct), Scope 2 (energy), and Scope 3 (value chain).",
  },
  {
    title: "OECD Mining Guidelines",
    description:
      "OECD framework for responsible mineral supply chains, focusing on environmental and social risk management.",
  },
  {
    title: "EU Mining Waste Directive",
    description:
      "European Union directive regulating waste from extractive industries, ensuring safe disposal and environmental protection.",
  },
  {
    title: "US EPA NEPA Standards",
    description:
      "Environmental Protection Agency (EPA) standards under the National Environmental Policy Act (NEPA) for assessing environmental impacts of mining projects.",
  },
  {
    title: "Indian Mines Act & DGMS Guidelines",
    description:
      "Regulations and benchmarks for mining safety, environmental compliance, and sustainable resource use in India.",
  },
  {
    title: "IFC Environmental & Social Standards",
    description:
      "World Bank Group’s International Finance Corporation standards for environmental, health, and social sustainability in mining projects.",
  },
];

export default function Standards() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-20">
        <div className="container mx-auto px-4">
          <Breadcrumb currentPage="Standards" />
          
          <section className="py-20 px-4 bg-muted/30">
            <div className="max-w-6xl mx-auto">
              <h1 className="text-3xl font-bold mb-8 text-center">
                Government & International Standards for LCA in Mining & Metallurgy
              </h1>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {standards.map((standard, index) => (
                  <Card
                    key={index}
                    className="bg-background border shadow-sm hover:shadow-md transition"
                  >
                    <CardHeader>
                      <CardTitle>{standard.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{standard.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
