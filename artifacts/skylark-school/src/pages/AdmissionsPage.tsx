import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Download } from "lucide-react";

export default function AdmissionsPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
    }
  };

  return (
    <div className="pt-24 pb-16 bg-muted/20 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-between items-center mb-12">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary">Admissions</h1>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Brochure
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-card border shadow-sm rounded-2xl p-8">
              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">✓</div>
                  <h2 className="text-3xl font-serif font-bold mb-4">Application Under Review</h2>
                  <p className="text-muted-foreground">Thank you. Our admissions team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex gap-2 mb-8">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className={`h-2 flex-1 rounded-full ${i <= step ? 'bg-primary' : 'bg-muted'}`} />
                    ))}
                  </div>
                  
                  {step === 1 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                      <h3 className="text-2xl font-bold mb-6">Step 1: Student Details</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2"><Label>First Name</Label><Input required /></div>
                          <div className="space-y-2"><Label>Last Name</Label><Input required /></div>
                        </div>
                        <div className="space-y-2"><Label>Date of Birth</Label><Input type="date" required /></div>
                        <div className="space-y-2"><Label>Applying for Grade</Label><Input required /></div>
                      </div>
                    </motion.div>
                  )}
                  {step === 2 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                      <h3 className="text-2xl font-bold mb-6">Step 2: Academic Background</h3>
                      <div className="space-y-4">
                        <div className="space-y-2"><Label>Current School</Label><Input required /></div>
                        <div className="space-y-2"><Label>Current Grade</Label><Input required /></div>
                      </div>
                    </motion.div>
                  )}
                  {step === 3 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                      <h3 className="text-2xl font-bold mb-6">Step 3: Parent/Guardian Info</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2"><Label>Parent Name</Label><Input required /></div>
                          <div className="space-y-2"><Label>Relationship</Label><Input required /></div>
                        </div>
                        <div className="space-y-2"><Label>Email</Label><Input type="email" required /></div>
                        <div className="space-y-2"><Label>Phone</Label><Input type="tel" required /></div>
                      </div>
                    </motion.div>
                  )}
                  {step === 4 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                      <h3 className="text-2xl font-bold mb-6">Step 4: Review and Submit</h3>
                      <p className="text-muted-foreground mb-6">Please verify all information before submitting.</p>
                      <div className="bg-muted p-4 rounded-lg text-sm">Demo review step. Click submit.</div>
                    </motion.div>
                  )}

                  <div className="flex justify-between pt-6 border-t">
                    <Button type="button" variant="outline" onClick={() => setStep(step - 1)} disabled={step === 1}>Back</Button>
                    <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
                      {step === 4 ? "Submit Application" : "Next Step"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-card border rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-4 font-serif">Fee Structure</h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Pre-Primary</AccordionTrigger>
                  <AccordionContent>$12,000 / year</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Primary (G1-G5)</AccordionTrigger>
                  <AccordionContent>$15,000 / year</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>Secondary (G6-G12)</AccordionTrigger>
                  <AccordionContent>$18,000 / year</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
            
            <div className="bg-primary text-primary-foreground rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-2 font-serif text-accent">Key Dates</h3>
              <ul className="space-y-3 mt-4 text-sm">
                <li className="flex justify-between border-b border-primary-foreground/10 pb-2">
                  <span>Applications Close</span>
                  <span className="font-bold">Dec 15</span>
                </li>
                <li className="flex justify-between border-b border-primary-foreground/10 pb-2">
                  <span>Interviews</span>
                  <span className="font-bold">Jan 10-20</span>
                </li>
                <li className="flex justify-between">
                  <span>Results Declared</span>
                  <span className="font-bold">Feb 01</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}