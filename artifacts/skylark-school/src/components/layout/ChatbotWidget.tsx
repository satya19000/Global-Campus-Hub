import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user'|'bot', text: string}[]>([
    { role: 'bot', text: 'Welcome to The Sky Lark School! How can I assist you today?' }
  ]);

  const handleQuickReply = (text: string) => {
    setMessages([...messages, { role: 'user', text }]);
    setTimeout(() => {
      let reply = "Our team will get back to you shortly.";
      if (text === "How to apply?") reply = "You can apply through our Admissions portal online. Step 1 is submitting student details.";
      else if (text === "What are the fees?") reply = "Fee details are available in the Admissions section under the Fee Structure accordion.";
      else if (text === "Campus tour?") reply = "You can book a campus tour directly from our homepage or contact the administration.";
      else if (text === "Academic programmes?") reply = "We offer Pre-Primary, Primary, Secondary, and specialized programs like STEM and AI Learning.";
      
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 w-80 bg-background border rounded-lg shadow-xl overflow-hidden flex flex-col h-[400px]">
          <div className="bg-primary text-primary-foreground p-3 flex justify-between items-center">
            <span className="font-medium">Sky Lark Assistant</span>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-6 w-6 text-primary-foreground hover:bg-primary/80">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-lg p-2 text-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t bg-background space-y-2">
            <div className="flex flex-wrap gap-2">
              {["How to apply?", "What are the fees?", "Campus tour?", "Academic programmes?"].map(q => (
                <button key={q} onClick={() => handleQuickReply(q)} className="text-xs bg-muted hover:bg-muted/80 px-2 py-1 rounded-full text-muted-foreground border transition-colors">
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <Button onClick={() => setIsOpen(!isOpen)} size="icon" className="h-12 w-12 rounded-full shadow-xl bg-primary hover:bg-primary/90 text-primary-foreground">
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>
    </div>
  );
}
