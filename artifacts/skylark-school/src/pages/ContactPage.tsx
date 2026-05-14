import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, CheckCircle } from "lucide-react";
import { FaLinkedin, FaInstagram, FaFacebook, FaYoutube, FaTwitter } from "react-icons/fa";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Contact Us — The Sky Lark School";
  }, []);

  return (
    <div className="pt-24 pb-16 min-h-screen bg-muted/10">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold text-primary mb-12 text-center"
        >
          Contact Us
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-card border p-8 rounded-2xl shadow-sm">
              <h2 className="text-2xl font-serif font-bold mb-6">Get in Touch</h2>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                  data-testid="contact-success"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold">Message Sent Successfully</h3>
                  <p className="text-sm text-muted-foreground mt-2">We will get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4" data-testid="contact-form">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Full Name</Label>
                    <Input id="contact-name" required data-testid="input-contact-name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input id="contact-email" type="email" required data-testid="input-contact-email" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-phone">Phone</Label>
                    <Input id="contact-phone" type="tel" data-testid="input-contact-phone" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea id="contact-message" rows={4} required data-testid="input-contact-message" />
                  </div>
                  <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-contact-submit">
                    Send Message
                  </Button>
                </form>
              )}
            </div>

            {/* Social Media */}
            <div className="bg-card border p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold font-serif mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {[
                  { Icon: FaLinkedin, label: "LinkedIn", color: "hover:text-blue-600" },
                  { Icon: FaInstagram, label: "Instagram", color: "hover:text-pink-500" },
                  { Icon: FaFacebook, label: "Facebook", color: "hover:text-blue-700" },
                  { Icon: FaYoutube, label: "YouTube", color: "hover:text-red-600" },
                  { Icon: FaTwitter, label: "Twitter", color: "hover:text-sky-500" },
                ].map(({ Icon, label, color }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground transition-colors ${color}`}
                    data-testid={`link-social-${label.toLowerCase()}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-sm">
              <h2 className="text-2xl font-serif font-bold mb-6 text-accent">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 mr-4 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Campus Address</h4>
                    <p className="text-primary-foreground/80">123 Education Boulevard<br />Innovation District, 400001<br />Mumbai, India</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-6 h-6 mr-4 text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Phone</h4>
                    <p className="text-primary-foreground/80">+91 22 1234 5678</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-6 h-6 mr-4 text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-primary-foreground/80">info@skylarkschool.edu</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden border shadow-sm" style={{ height: "320px" }}>
              <iframe
                title="The Sky Lark School — Campus Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.820,19.070,72.900,19.130&amp;layer=mapnik&amp;marker=19.0990,72.8777"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                data-testid="map-embed"
              />
            </div>
            <p className="text-xs text-muted-foreground -mt-4 text-center">
              Map data &copy; <a href="https://openstreetmap.org/copyright" className="underline hover:text-foreground" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
