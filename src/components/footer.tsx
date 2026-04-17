export function Footer() {
  return (
    <footer className="w-full py-8 border-t border-border/50 bg-background/80 backdrop-blur-sm mt-auto text-center">
      <div className="container mx-auto px-4">
        <p className="text-muted-foreground text-sm font-medium">
          © {new Date().getFullYear()} Mohammed Amine El Bouziani. All rights reserved.
        </p>
        <p className="text-muted-foreground/60 text-xs mt-2">
          Built with Next.js, Tailwind CSS, and Framer Motion.
        </p>
      </div>
    </footer>
  );
}
