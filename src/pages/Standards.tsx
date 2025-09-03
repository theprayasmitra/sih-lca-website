import { Breadcrumb } from "@/components/Breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
<<<<<<< HEAD
import { Footer } from "@/components/Footer";
=======
import { ExternalLink } from "lucide-react";
>>>>>>> 60c0564d9cdc69162a1c45a973e78f9dd1a1fc0c

const standards = {
  International: [
    {
      title: "ISO 14040 & 14044",
      description:
        "Defines the principles and framework for Life Cycle Assessment (LCA), including goal definition, scope, inventory analysis, and interpretation.",
      link: "https://www.iso.org/standard/37456.html"
    },
    {
      title: "ISO 14067",
      description:
        "Provides requirements and guidelines for quantifying and reporting the carbon footprint of products (CFP).",
      link: "https://www.iso.org/standard/71206.html"
    },
    {
      title: "GHG Protocol",
      description:
        "Framework for measuring greenhouse gas emissions across Scope 1 (direct), Scope 2 (energy), and Scope 3 (value chain).",
      link: "https://ghgprotocol.org/"
    },
    {
      title: "UNEP/SETAC Guidelines",
      description:
        "International guidelines for applying LCA in metallurgy and mining, with focus on sustainability and circular economy.",
      link: "https://www.lifecycleinitiative.org/"
    }
  ],
  India: [
    {
      title: "Bureau of Indian Standards (BIS)",
      description:
        "National standards for environmental management, mining safety, and sustainability reporting in India.",
      link: "https://www.services.bis.gov.in/"
    },
    {
      title: "National Mineral Policy 2019",
      description:
        "Government policy emphasizing scientific mining, environmental responsibility, and sustainable development in India.",
      link: "https://mines.gov.in/writereaddata/UploadFile/NMP12032019.pdf"
    }
  ],
  US: [
    {
      title: "EPA LCA Guidelines",
      description:
        "U.S. Environmental Protection Agency standards for conducting LCAs in industries including mining and manufacturing.",
      link: "https://www.epa.gov/lca"
    },
    {
      title: "Energy Star Program",
      description:
        "Benchmarks for energy efficiency and sustainable practices applicable to industrial processes.",
      link: "https://www.energystar.gov/"
    }
  ],
  EU: [
    {
      title: "EU Product Environmental Footprint (PEF)",
      description:
        "A harmonized method for measuring and communicating the environmental performance of products in the EU.",
      link: "https://ec.europa.eu/environment/eussd/smgp/ef_pilots.htm"
    },
    {
      title: "EU Mining Waste Directive",
      description:
        "Framework for safe waste management in extractive industries, including environmental protection measures.",
      link: "https://ec.europa.eu/environment/waste/mining/index.htm"
    }
  ]
};

export default function Standards() {
  return (
<<<<<<< HEAD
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
=======
    <section className="pt-24 pb-20 px-4 bg-gradient-to-b from-muted/20 via-background to-muted/20">
      <div className="container mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <Breadcrumb currentPage="Standards" />

        {/* Page Heading */}
        <h1 className="text-3xl lg:text-4xl font-bold mb-4 text-center">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Government & International Standards
          </span>
        </h1>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Explore key benchmarks and policies shaping sustainable practices in
          mining and metallurgy industries across the globe.
        </p>

        {/* Grouped Standards */}
        <div className="space-y-16">
          {Object.entries(standards).map(([region, items]) => (
            <div key={region}>
              <h2 className="text-2xl font-semibold mb-8 text-foreground border-b pb-2 border-border">
                {region}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((standard, index) => (
                  <a
                    key={index}
                    href={standard.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Card className="h-full bg-background border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          {standard.title}
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition" />
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground leading-relaxed">
                          {standard.description}
                        </p>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </div>
          ))}
>>>>>>> 60c0564d9cdc69162a1c45a973e78f9dd1a1fc0c
        </div>
      </main>
      <Footer />
    </div>
  );
}
