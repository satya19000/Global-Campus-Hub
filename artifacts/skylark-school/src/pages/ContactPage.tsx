import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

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
                <div className="py-12 text-center text-green-600">
                  <div className="text-4xl mb-4">✓</div>
                  <h3 className="text-xl font-bold">Message Sent Successfully</h3>
                  <p className="text-sm text-muted-foreground mt-2">We will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input required />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input type="email" required />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input type="tel" />
                  </div>
                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea rows={4} required />
                  </div>
                  <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Send Message</Button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-sm">
              <h2 className="text-2xl font-serif font-bold mb-6 text-accent">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 mr-4 text-accent mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Campus Address</h4>
                    <p className="text-primary-foreground/80">123 Education Boulevard<br/>Innovation District, 10001<br/>Global City</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-6 h-6 mr-4 text-accent" />
                  <div>
                    <h4 className="font-bold mb-1">Phone</h4>
                    <p className="text-primary-foreground/80">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-6 h-6 mr-4 text-accent" />
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-primary-foreground/80">info@skylarkschool.edu</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border rounded-2xl h-64 overflow-hidden relative shadow-sm">
              <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="font-medium">Google Maps Embed Placeholder</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}