import { useState, useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Calendar, Book, GraduationCap, CreditCard, MessageSquare,
  FileText, Bell, CheckCircle, Clock, User, Bot, Send, X
} from "lucide-react";

const circulars = [
  { id: 1, title: "Annual Sports Day – Registration Open", date: "Nov 12, 2025", tag: "Event", unread: true },
  { id: 2, title: "Winter Break Schedule: Dec 22 – Jan 5", date: "Nov 8, 2025", tag: "Holiday", unread: true },
  { id: 3, title: "Parent-Teacher Conference – Slot Booking", date: "Nov 3, 2025", tag: "Meeting", unread: false },
  { id: 4, title: "Science Fair Project Submission Deadline", date: "Oct 28, 2025", tag: "Academic", unread: false },
  { id: 5, title: "New Library Resource Portal Launched", date: "Oct 20, 2025", tag: "Update", unread: false },
];

const homework = [
  { subject: "Science", task: "Eco-systems Project", due: "Tomorrow", status: "Pending" },
  { subject: "Mathematics", task: "Chapter 7 – Algebra Exercises", due: "Nov 15", status: "Pending" },
  { subject: "English", task: "Essay: Describe a Hero", due: "Nov 18", status: "Submitted" },
  { subject: "History", task: "Timeline: World War II", due: "Nov 20", status: "Pending" },
];

const teacherMessages = [
  { teacher: "Mrs. Anita Singh", subject: "Mathematics", message: "Aryan is doing exceptionally well in algebra. Encourage daily practice.", time: "2h ago" },
  { teacher: "Mr. David Fernandez", subject: "Science", message: "The eco-systems project topic has been finalised. Please review the rubric shared.", time: "Yesterday" },
  { teacher: "Ms. Priya Sharma", subject: "English", message: "Essay submitted on time. Well structured — excellent vocabulary usage.", time: "2 days ago" },
];

const botResponses: Record<string, string> = {
  default: "I can help you with fee payments, circulars, attendance, exam schedules, and more. What would you like to know?",
  fee: "Aryan's current outstanding fee is $4,500 due by Nov 30. You can pay via Net Banking, UPI, or Card using the 'Pay Now' button on the portal.",
  attendance: "Aryan has a 95% attendance rate this term — 42 days present, 2 days absent. The minimum required attendance is 75%.",
  result: "Aryan's latest results: Mathematics 94/100, Science 88/100, English 91/100. Term report cards will be issued on Nov 25.",
  circular: "5 circulars are available. The most recent is 'Annual Sports Day – Registration Open' dated Nov 12. Check the Circulars section below.",
  homework: "Aryan has 3 pending assignments: Science eco-systems project (due tomorrow), Mathematics algebra exercises (Nov 15), and History timeline (Nov 20).",
  exam: "The next exam schedule is: Mathematics – Nov 22, Science – Nov 24, English – Nov 26. Hall tickets will be issued one week prior.",
};

function PortalChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hello! I'm the Sky Lark Parent Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    const lower = userMsg.toLowerCase();
    const reply =
      lower.includes("fee") ? botResponses.fee :
      lower.includes("attend") ? botResponses.attendance :
      lower.includes("result") || lower.includes("mark") || lower.includes("score") ? botResponses.result :
      lower.includes("circular") || lower.includes("notice") ? botResponses.circular :
      lower.includes("homework") || lower.includes("assignment") ? botResponses.homework :
      lower.includes("exam") || lower.includes("test") || lower.includes("schedule") ? botResponses.exam :
      botResponses.default;
    setTimeout(() => setMessages(prev => [...prev, { role: "bot", text: reply }]), 600);
  };

  return (
    <div className="bg-card border rounded-2xl shadow-sm overflow-hidden" data-testid="portal-chatbot">
      <div className="flex items-center justify-between p-4 border-b bg-primary/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-bold text-sm">Sky Lark Assistant</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" /> Online
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setOpen(!open)} data-testid="button-portal-chat-toggle">
          {open ? <X className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
        </Button>
      </div>

      {open && (
        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}>
          <div className="h-52 overflow-y-auto p-4 space-y-3 bg-muted/20" data-testid="portal-chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "bot" && (
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                )}
                <div className={`max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-card border"}`}>
                  {msg.text}
                </div>
                {msg.role === "user" && (
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-3 h-3" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="p-3 border-t flex gap-2">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Ask about fees, results, schedule..."
              className="text-xs h-8"
              data-testid="input-portal-chat"
            />
            <Button size="icon" className="h-8 w-8 bg-primary flex-shrink-0" onClick={send} data-testid="button-portal-chat-send">
              <Send className="w-3.5 h-3.5" />
            </Button>
          </div>
        </motion.div>
      )}

      {!open && (
        <div className="p-4">
          <p className="text-xs text-muted-foreground mb-3">Ask me about fees, attendance, homework, results, or upcoming exams.</p>
          <div className="flex flex-wrap gap-1.5">
            {["Fee due?", "Attendance?", "Exam schedule?"].map(q => (
              <button
                key={q}
                onClick={() => { setOpen(true); setInput(q); }}
                className="text-xs bg-muted hover:bg-muted/80 px-2.5 py-1 rounded-full border border-border/60 transition-colors"
                data-testid={`quick-question-${q.toLowerCase().replace(/[^a-z]/g, '-')}`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ParentPortalPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setPageMeta({
      title: isAuthenticated ? "Parent Portal — The Sky Lark School" : "Parent Portal Login — The Sky Lark School",
      description: "The Sky Lark School Parent Portal — track attendance, homework, exam results, fee payments, circulars, and message teachers, all in one place.",
    });
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border shadow-xl rounded-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-primary mb-2">Parent Portal</h1>
            <p className="text-sm text-muted-foreground">Access your child's academic records, fees, and school communications.</p>
            <div className="mt-4 p-3 bg-muted/60 rounded-lg text-xs text-muted-foreground">
              Demo: <span className="font-mono font-bold">parent@skylark.edu</span> / <span className="font-mono font-bold">demo123</span>
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setIsAuthenticated(true); }} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pp-email">Email</Label>
              <Input id="pp-email" defaultValue="parent@skylark.edu" data-testid="input-pp-email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pp-password">Password</Label>
              <Input id="pp-password" type="password" defaultValue="demo123" autoComplete="current-password" data-testid="input-pp-password" />
            </div>
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-pp-login">Login to Portal</Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 bg-muted/10 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-serif font-bold text-primary">Welcome, Parent</h1>
            <p className="text-muted-foreground mt-1">Student: <span className="font-bold text-foreground">Aryan Miller</span> · Grade 8A · Roll No. 24</p>
          </div>
          <Button variant="outline" onClick={() => setIsAuthenticated(false)} data-testid="button-pp-logout">Logout</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Attendance */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-card border rounded-2xl p-6 shadow-sm" data-testid="portal-attendance">
            <div className="flex items-center mb-4 gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold">Attendance</h2>
            </div>
            <div className="text-4xl font-bold text-primary mb-1">95%</div>
            <div className="w-full h-2 bg-muted rounded-full mb-3">
              <div className="h-full bg-green-500 rounded-full" style={{ width: "95%" }} />
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <div className="flex justify-between"><span>Present</span><span className="font-semibold text-green-600">42 days</span></div>
              <div className="flex justify-between"><span>Absent</span><span className="font-semibold text-red-500">2 days</span></div>
              <div className="flex justify-between border-t pt-2 mt-2"><span>Minimum Required</span><span className="font-semibold">75%</span></div>
            </div>
          </motion.div>

          {/* Fees */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card border rounded-2xl p-6 shadow-sm" data-testid="portal-fees">
            <div className="flex items-center mb-4 gap-2">
              <CreditCard className="w-5 h-5 text-accent" />
              <h2 className="text-xl font-bold">Fees Due</h2>
            </div>
            <div className="text-4xl font-bold text-foreground mb-1">$4,500</div>
            <p className="text-sm text-muted-foreground mb-4">Due by <span className="font-semibold text-destructive">Nov 30, 2025</span></p>
            <div className="space-y-2 text-xs text-muted-foreground mb-4">
              <div className="flex justify-between"><span>Term 2 Tuition</span><span>$4,000</span></div>
              <div className="flex justify-between"><span>Activity Fee</span><span>$300</span></div>
              <div className="flex justify-between"><span>Library Fee</span><span>$200</span></div>
            </div>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-pp-pay">Pay Now</Button>
          </motion.div>

          {/* Messages */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-card border rounded-2xl p-6 shadow-sm" data-testid="portal-messages">
            <div className="flex items-center mb-4 gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold">Teacher Messages</h2>
            </div>
            <div className="space-y-3">
              {teacherMessages.map((msg, i) => (
                <div key={i} className="p-3 bg-muted/40 rounded-lg text-xs border border-border/40" data-testid={`portal-message-${i}`}>
                  <div className="flex justify-between mb-1">
                    <p className="font-bold">{msg.teacher}</p>
                    <span className="text-muted-foreground">{msg.time}</span>
                  </div>
                  <p className="text-[10px] text-accent font-medium mb-1">{msg.subject}</p>
                  <p className="text-muted-foreground leading-relaxed">{msg.message}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Homework */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 bg-card border rounded-2xl p-6 shadow-sm" data-testid="portal-homework">
            <div className="flex items-center mb-6 gap-2">
              <Book className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold">Homework & Assignments</h2>
            </div>
            <div className="space-y-3">
              {homework.map((hw, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl border border-border/40" data-testid={`portal-hw-${i}`}>
                  <div className="flex items-center gap-3">
                    {hw.status === "Submitted"
                      ? <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      : <Clock className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                    }
                    <div>
                      <p className="font-semibold text-sm">{hw.task}</p>
                      <p className="text-xs text-muted-foreground">{hw.subject} · Due: {hw.due}</p>
                    </div>
                  </div>
                  <Badge variant={hw.status === "Submitted" ? "secondary" : "outline"} className={hw.status === "Submitted" ? "text-green-600" : "text-yellow-600"}>
                    {hw.status}
                  </Badge>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Exam Results */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-card border rounded-2xl p-6 shadow-sm" data-testid="portal-results">
            <div className="flex items-center mb-6 gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold">Exam Results</h2>
            </div>
            <div className="space-y-4 text-sm">
              {[
                { subject: "Mathematics", score: 94, max: 100 },
                { subject: "Science", score: 88, max: 100 },
                { subject: "English", score: 91, max: 100 },
                { subject: "History", score: 85, max: 100 },
                { subject: "Computer Sc.", score: 97, max: 100 },
              ].map((r, i) => (
                <div key={i} data-testid={`portal-result-${i}`}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{r.subject}</span>
                    <span className="font-bold text-primary">{r.score}/{r.max}</span>
                  </div>
                  <div className="w-full h-1.5 bg-muted rounded-full">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${r.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Circulars Feed */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 bg-card border rounded-2xl p-6 shadow-sm" data-testid="portal-circulars">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold">Circulars & Notices</h2>
              </div>
              {circulars.filter(c => c.unread).length > 0 && (
                <Badge className="bg-primary text-primary-foreground text-xs" data-testid="unread-circulars-badge">
                  {circulars.filter(c => c.unread).length} New
                </Badge>
              )}
            </div>
            <div className="space-y-3">
              {circulars.map((circ) => (
                <div
                  key={circ.id}
                  className={`flex items-start justify-between p-4 rounded-xl border transition-colors cursor-pointer hover:border-primary/40 ${circ.unread ? 'bg-primary/5 border-primary/20' : 'bg-muted/30 border-border/40'}`}
                  data-testid={`circular-${circ.id}`}
                >
                  <div className="flex items-start gap-3">
                    <FileText className={`w-4 h-4 flex-shrink-0 mt-0.5 ${circ.unread ? 'text-primary' : 'text-muted-foreground'}`} />
                    <div>
                      <p className={`font-semibold text-sm ${circ.unread ? 'text-foreground' : 'text-muted-foreground'}`}>{circ.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{circ.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Badge variant="outline" className="text-[10px] h-5">{circ.tag}</Badge>
                    {circ.unread && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Embedded AI Chatbot */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <PortalChatbot />
          </motion.div>

        </div>
      </div>
    </div>
  );
}
