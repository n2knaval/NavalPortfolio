import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, CheckCircle, AlertCircle, RefreshCw } from "lucide-react";

function generateCaptcha() {
  const ops = ["+", "-", "×"] as const;
  const op = ops[Math.floor(Math.random() * ops.length)];
  let a = Math.floor(Math.random() * 10) + 1;
  let b = Math.floor(Math.random() * 10) + 1;
  if (op === "-" && b > a) [a, b] = [b, a];
  const answer = op === "+" ? a + b : op === "-" ? a - b : a * b;
  return { question: `${a} ${op} ${b}`, answer };
}

type Step = "captcha" | "form" | "success" | "error";

interface ContactFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ContactFormModal({ open, onOpenChange }: ContactFormModalProps) {
  const [step, setStep] = useState<Step>("captcha");
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState(false);

  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (open) {
      setStep("captcha");
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
      setCaptchaError(false);
      setSenderEmail("");
      setSubject("");
      setMessage("");
      setEmailError("");
      setSending(false);
    }
  }, [open]);

  function refreshCaptcha() {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
    setCaptchaError(false);
  }

  function handleCaptchaSubmit() {
    if (parseInt(captchaInput) === captcha.answer) {
      setStep("form");
      setCaptchaError(false);
    } else {
      setCaptchaError(true);
      setCaptchaInput("");
      setCaptcha(generateCaptcha());
    }
  }

  function validateEmail(val: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  async function handleSend() {
    if (!validateEmail(senderEmail)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    if (!message.trim()) return;

    setSending(true);
    setEmailError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senderEmail, subject, message }),
      });

      if (res.ok) {
        setStep("success");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStep("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStep("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden">
        <DialogTitle className="sr-only">Send a Message to Naval Kishore</DialogTitle>
        <DialogDescription className="sr-only">
          Complete the CAPTCHA and then send a message directly to Naval Kishore.
        </DialogDescription>

        <div className="bg-gradient-to-br from-[#0B1B32] to-[#1a2744] p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#6C63FF]/20">
              <Mail className="h-5 w-5 text-[#00E0FF]" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-white text-base">Send a Message</h3>
              <p className="text-xs text-white/60">Reach Naval directly in his inbox</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {step === "captcha" && (
            <div className="space-y-5">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Please verify you're human</p>
                <div className="inline-block bg-muted rounded-lg px-6 py-4 mt-1">
                  <span className="font-heading font-bold text-2xl text-foreground tracking-widest select-none">
                    {captcha.question} = ?
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Input
                  type="number"
                  placeholder="Enter your answer"
                  value={captchaInput}
                  onChange={e => { setCaptchaInput(e.target.value); setCaptchaError(false); }}
                  onKeyDown={e => e.key === "Enter" && handleCaptchaSubmit()}
                  className={captchaError ? "border-destructive" : ""}
                  data-testid="input-captcha"
                />
                {captchaError && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> Incorrect answer. Try the new question.
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={refreshCaptcha}
                  data-testid="button-refresh-captcha"
                  className="flex-shrink-0"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] text-white border-0"
                  onClick={handleCaptchaSubmit}
                  disabled={!captchaInput}
                  data-testid="button-verify-captcha"
                >
                  Verify
                </Button>
              </div>
            </div>
          )}

          {step === "form" && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">Your Email *</label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={senderEmail}
                  onChange={e => { setSenderEmail(e.target.value); setEmailError(""); }}
                  className={emailError ? "border-destructive" : ""}
                  data-testid="input-sender-email"
                />
                {emailError && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> {emailError}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">Subject</label>
                <Input
                  type="text"
                  placeholder="What's this about?"
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  data-testid="input-subject"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground">Message *</label>
                <Textarea
                  placeholder="Write your message here..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="min-h-[120px] resize-none"
                  data-testid="input-message"
                />
              </div>

              <Button
                className="w-full bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] text-white border-0"
                disabled={!senderEmail || !message.trim() || sending}
                onClick={handleSend}
                data-testid="button-send-email"
              >
                {sending ? "Sending..." : "Send Message"}
              </Button>
            </div>
          )}

          {step === "success" && (
            <div className="text-center py-6 space-y-3">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
              <h4 className="font-heading font-bold text-foreground text-lg">Message Sent!</h4>
              <p className="text-sm text-muted-foreground">
                Thanks for reaching out. Naval will get back to you soon.
              </p>
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                data-testid="button-close-success"
              >
                Close
              </Button>
            </div>
          )}

          {step === "error" && (
            <div className="text-center py-6 space-y-3">
              <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
              <h4 className="font-heading font-bold text-foreground text-lg">Failed to Send</h4>
              <p className="text-sm text-muted-foreground">{errorMsg}</p>
              <div className="flex gap-2 justify-center">
                <Button variant="outline" onClick={() => setStep("form")} data-testid="button-retry-send">
                  Try Again
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-close-error">
                  Close
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
