import { useState, useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Download, CheckCircle, Upload, FileText, User, BookOpen, FolderOpen } from "lucide-react";

const TOTAL_STEPS = 4;

const steps = [
  { label: "Personal", icon: User },
  { label: "Academic", icon: BookOpen },
  { label: "Documents", icon: FolderOpen },
  { label: "Review", icon: FileText },
];

export default function AdmissionsPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", dob: "", grade: "",
    parentName: "", relationship: "", email: "", phone: "",
    currentSchool: "", currentGrade: "",
    birthCert: false, reportCard: false, photo: false, transferCert: false,
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < TOTAL_STEPS) setStep(step + 1);
    else setSubmitted(true);
  };

  useEffect(() => {
    setPageMeta({ title: "Admissions — The Sky Lark School", description: "Apply to The Sky Lark School. Complete our multi-step application, explore fee structures, key dates, and scholarship opportunities. Enrolments open for 2025-26." });
  }, []);

  return (
    <div className="pt-24 pb-16 bg-muted/20 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-between items-center mb-12">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary">Admissions</h1>
          <Button variant="outline" className="gap-2" data-testid="button-download-brochure">
            <Download className="w-4 h-4" /> Brochure
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-card border shadow-sm rounded-2xl p-8">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
                  <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                  <h2 className="text-3xl font-serif font-bold mb-4">Application Under Review</h2>
                  <p className="text-muted-foreground">Thank you. Our admissions team will contact you within 3-5 business days.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleNext} className="space-y-6" data-testid="admissions-form">
                  {/* Step indicator */}
                  <div className="flex items-center gap-2 mb-8">
                    {steps.map((s, i) => {
                      const idx = i + 1;
                      const StepIcon = s.icon;
                      return (
                        <div key={i} className="flex items-center flex-1">
                          <div className={`flex items-center gap-1.5 flex-shrink-0 transition-all ${idx <= step ? 'text-primary' : 'text-muted-foreground'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${idx < step ? 'bg-primary text-white' : idx === step ? 'bg-primary/20 text-primary ring-2 ring-primary' : 'bg-muted text-muted-foreground'}`}>
                              {idx < step ? <CheckCircle className="w-4 h-4" /> : <StepIcon className="w-4 h-4" />}
                            </div>
                            <span className={`hidden sm:block text-xs font-medium ${idx === step ? 'text-primary' : 'text-muted-foreground'}`}>{s.label}</span>
                          </div>
                          {i < steps.length - 1 && (
                            <div className={`flex-1 h-0.5 mx-2 rounded-full transition-all ${idx < step ? 'bg-primary' : 'bg-muted'}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                        <h3 className="text-2xl font-bold mb-6">Step 1: Personal Information</h3>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2"><Label>First Name</Label><Input required data-testid="input-first-name" value={formData.firstName} onChange={e => setFormData(p => ({ ...p, firstName: e.target.value }))} /></div>
                            <div className="space-y-2"><Label>Last Name</Label><Input required data-testid="input-last-name" value={formData.lastName} onChange={e => setFormData(p => ({ ...p, lastName: e.target.value }))} /></div>
                          </div>
                          <div className="space-y-2"><Label>Date of Birth</Label><Input type="date" required data-testid="input-dob" value={formData.dob} onChange={e => setFormData(p => ({ ...p, dob: e.target.value }))} /></div>
                          <div className="space-y-2"><Label>Applying for Grade</Label><Input required placeholder="e.g. Grade 6" data-testid="input-grade" value={formData.grade} onChange={e => setFormData(p => ({ ...p, grade: e.target.value }))} /></div>
                          <div className="border-t pt-4 mt-4">
                            <p className="text-sm font-semibold text-muted-foreground mb-3">Parent / Guardian Information</p>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2"><Label>Parent Name</Label><Input required data-testid="input-parent-name" value={formData.parentName} onChange={e => setFormData(p => ({ ...p, parentName: e.target.value }))} /></div>
                              <div className="space-y-2"><Label>Relationship</Label><Input required placeholder="Father / Mother / Guardian" data-testid="input-relationship" value={formData.relationship} onChange={e => setFormData(p => ({ ...p, relationship: e.target.value }))} /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mt-4">
                              <div className="space-y-2"><Label>Email</Label><Input type="email" required data-testid="input-email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} /></div>
                              <div className="space-y-2"><Label>Phone</Label><Input type="tel" required data-testid="input-phone" value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} /></div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                        <h3 className="text-2xl font-bold mb-6">Step 2: Academic Background</h3>
                        <div className="space-y-4">
                          <div className="space-y-2"><Label>Current School Name</Label><Input required placeholder="Name of current / previous school" data-testid="input-current-school" value={formData.currentSchool} onChange={e => setFormData(p => ({ ...p, currentSchool: e.target.value }))} /></div>
                          <div className="space-y-2"><Label>Current Grade / Class</Label><Input required placeholder="e.g. Grade 5" data-testid="input-current-grade" value={formData.currentGrade} onChange={e => setFormData(p => ({ ...p, currentGrade: e.target.value }))} /></div>
                          <div className="space-y-2"><Label>Overall Percentage / CGPA</Label><Input placeholder="e.g. 85% or 8.5 CGPA" /></div>
                          <div className="space-y-2"><Label>Extracurricular Activities</Label><Input placeholder="Sports, arts, clubs, etc." /></div>
                          <div className="space-y-2"><Label>Reason for Applying to Sky Lark</Label><textarea className="w-full min-h-[80px] px-3 py-2 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Tell us what draws you to The Sky Lark School..." /></div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                        <h3 className="text-2xl font-bold mb-2">Step 3: Documents Upload</h3>
                        <p className="text-sm text-muted-foreground mb-6">Please upload the required documents. Accepted formats: PDF, JPG, PNG (max 5MB each).</p>
                        <div className="space-y-4">
                          {[
                            { key: "birthCert", label: "Birth Certificate", required: true, desc: "Scanned copy of student's birth certificate" },
                            { key: "reportCard", label: "Previous Report Card", required: true, desc: "Last two years' academic report cards" },
                            { key: "photo", label: "Passport Size Photograph", required: true, desc: "Recent photograph with white background" },
                            { key: "transferCert", label: "Transfer Certificate", required: false, desc: "From previous school (if applicable)" },
                          ].map((doc) => (
                            <div key={doc.key} className={`border-2 rounded-xl p-4 transition-all ${formData[doc.key as keyof typeof formData] ? 'border-green-500 bg-green-50 dark:bg-green-950/30' : 'border-dashed border-border hover:border-primary/50'}`} data-testid={`upload-${doc.key}`}>
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex items-start gap-3">
                                  {formData[doc.key as keyof typeof formData] ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                  ) : (
                                    <Upload className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                                  )}
                                  <div>
                                    <p className="font-semibold text-sm">
                                      {doc.label}
                                      {doc.required && <span className="text-destructive ml-1">*</span>}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{doc.desc}</p>
                                  </div>
                                </div>
                                <Button
                                  type="button"
                                  variant={formData[doc.key as keyof typeof formData] ? "outline" : "secondary"}
                                  size="sm"
                                  onClick={() => setFormData(p => ({ ...p, [doc.key]: !p[doc.key as keyof typeof p] }))}
                                  data-testid={`button-upload-${doc.key}`}
                                >
                                  {formData[doc.key as keyof typeof formData] ? "Uploaded" : "Upload"}
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-4">Files clicked "Upload" are simulated for this demo. No actual files are sent.</p>
                      </motion.div>
                    )}

                    {step === 4 && (
                      <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                        <h3 className="text-2xl font-bold mb-6">Step 4: Review and Submit</h3>
                        <p className="text-muted-foreground mb-6">Please review your information before submitting.</p>
                        <div className="space-y-4">
                          <div className="bg-muted/40 rounded-xl p-5 space-y-2 text-sm border border-border/40">
                            <h4 className="font-bold text-base mb-3">Personal Information</h4>
                            <div className="grid grid-cols-2 gap-2">
                              <div><span className="text-muted-foreground">Name:</span> <span className="font-medium">{formData.firstName || "—"} {formData.lastName}</span></div>
                              <div><span className="text-muted-foreground">Applying for:</span> <span className="font-medium">{formData.grade || "—"}</span></div>
                              <div><span className="text-muted-foreground">Parent:</span> <span className="font-medium">{formData.parentName || "—"}</span></div>
                              <div><span className="text-muted-foreground">Email:</span> <span className="font-medium">{formData.email || "—"}</span></div>
                            </div>
                          </div>
                          <div className="bg-muted/40 rounded-xl p-5 text-sm border border-border/40">
                            <h4 className="font-bold text-base mb-3">Academic Background</h4>
                            <div><span className="text-muted-foreground">Current School:</span> <span className="font-medium">{formData.currentSchool || "—"}</span></div>
                          </div>
                          <div className="bg-muted/40 rounded-xl p-5 text-sm border border-border/40">
                            <h4 className="font-bold text-base mb-3">Documents</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { key: "birthCert", label: "Birth Certificate" },
                                { key: "reportCard", label: "Report Card" },
                                { key: "photo", label: "Photograph" },
                                { key: "transferCert", label: "Transfer Cert" },
                              ].map(d => (
                                <div key={d.key} className="flex items-center gap-2">
                                  {formData[d.key as keyof typeof formData]
                                    ? <CheckCircle className="w-4 h-4 text-green-500" />
                                    : <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30" />
                                  }
                                  <span className={formData[d.key as keyof typeof formData] ? '' : 'text-muted-foreground'}>{d.label}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex justify-between pt-6 border-t">
                    <Button type="button" variant="outline" onClick={() => setStep(step - 1)} disabled={step === 1} data-testid="button-admissions-back">Back</Button>
                    <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-admissions-next">
                      {step === TOTAL_STEPS ? "Submit Application" : "Next Step"}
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
                  <AccordionTrigger data-testid="fee-preprimary">Pre-Primary</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between"><span>Tuition</span><span className="font-bold">$12,000 / yr</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>Activities</span><span>$1,200 / yr</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>Meals</span><span>$800 / yr</span></div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger data-testid="fee-primary">Primary (G1-G5)</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between"><span>Tuition</span><span className="font-bold">$15,000 / yr</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>Activities</span><span>$1,500 / yr</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>Meals</span><span>$1,000 / yr</span></div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger data-testid="fee-secondary">Secondary (G6-G12)</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between"><span>Tuition</span><span className="font-bold">$18,000 / yr</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>Activities</span><span>$2,000 / yr</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>Meals</span><span>$1,200 / yr</span></div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-muted-foreground">Scholarships available for meritorious students. Inquire at admissions office.</p>
              </div>
            </div>

            <div className="bg-primary text-primary-foreground rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-2 font-serif text-accent">Key Dates</h3>
              <ul className="space-y-3 mt-4 text-sm">
                {[
                  { label: "Applications Open", date: "Oct 01" },
                  { label: "Applications Close", date: "Dec 15" },
                  { label: "Entrance Assessment", date: "Jan 05" },
                  { label: "Interviews", date: "Jan 10-20" },
                  { label: "Results Declared", date: "Feb 01" },
                  { label: "Enrolment Deadline", date: "Mar 01" },
                ].map((item, i) => (
                  <li key={i} className="flex justify-between border-b border-primary-foreground/10 pb-2 last:border-0 last:pb-0">
                    <span>{item.label}</span>
                    <span className="font-bold">{item.date}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-accent/10 border border-accent/30 rounded-2xl p-6">
              <h3 className="text-lg font-bold font-serif mb-2">Scholarships Available</h3>
              <p className="text-sm text-muted-foreground">Merit-based and need-based scholarships covering up to 50% of tuition fees. Contact our admissions office for eligibility criteria.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
