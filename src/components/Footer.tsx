import { Recycle, Mail, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Recycle className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold">CircularLCA</h3>
                <p className="text-xs text-muted-foreground">AI-Driven Sustainability</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Advancing circularity and sustainability in metallurgy and mining through intelligent life cycle assessment.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Platform</h4>
            <div className="space-y-2">
              <a href="#features" className="block text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Features
              </a>
              <a href="#process" className="block text-sm text-muted-foreground hover:text-foreground transition-smooth">
                How it Works
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-smooth">
                API Documentation
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Integrations
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Resources</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Case Studies
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-smooth">
                White Papers
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Blog
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Support Center
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Connect</h4>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Mail className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Get updates</p>
              <Button variant="professional" size="sm">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2024 CircularLCA. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}