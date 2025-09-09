import { Breadcrumb } from "@/components/Breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { Footer } from "@/components/Footer"; // ✅ Import footer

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
    <div className="min-h-screen bg-background">
      <main className="pt-20">
        <section className="pt-4 pb-20 px-4 bg-background">
          <div className="container mx-auto max-w-6xl">
            {/* Breadcrumb */}
            <Breadcrumb currentPage="Standards" />

            {/* Page Heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-center">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Government & International Standards
              </span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-3xl mx-auto">
              Explore key benchmarks and policies shaping sustainable practices in
              mining and metallurgy industries across the globe.
            </p>

            {/* Grouped Standards */}
            <div className="space-y-12 sm:space-y-16">
              {Object.entries(standards).map(([region, items]) => (
                <div key={region}>
                  <h2 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8 text-foreground border-b pb-2 border-border">
                    {region}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {items.map((standard, index) => (
                      <a
                        key={index}
                        href={standard.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Card className="h-full bg-background border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                          <CardHeader className="flex flex-row items-center justify-between p-4 sm:p-6">
                            <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                              {standard.title}
                              <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition" />
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 sm:p-6 pt-0">
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                              {standard.description}
                            </p>
                          </CardContent>
                        </Card>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
