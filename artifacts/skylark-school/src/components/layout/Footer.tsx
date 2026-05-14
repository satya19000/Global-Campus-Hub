import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-muted/50 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-serif font-bold text-xl mb-4">The Sky Lark School</h3>
          <p className="text-sm text-muted-foreground">
            Shaping Future Global Leaders with excellence in education, innovation, and character building.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/academics">Academics</Link></li>
            <li><Link href="/admissions">Admissions</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Portals</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/parent-portal">Parent Portal</Link></li>
            <li><Link href="/smart-campus">Smart Campus</Link></li>
            <li><Link href="/careers">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <address className="not-italic text-sm text-muted-foreground space-y-2">
            <p>123 Education Boulevard</p>
            <p>Innovation District, 10001</p>
            <p>info@skylarkschool.edu</p>
            <p>+1 (555) 123-4567</p>
          </address>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} The Sky Lark School. All rights reserved.</p>
      </div>
    </footer>
  );
}
