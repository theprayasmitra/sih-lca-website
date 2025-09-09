import { Recycle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Recycle className="h-6 w-6 text-primary" />
          <h3 className="font-bold text-lg">Minerva</h3>
        </div>

        {/* Bottom Bar */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Minerva. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}