import { useState, useRef } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, XCircle, Loader } from "lucide-react";
import emailjs from "@emailjs/browser";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";

// ─── EmailJS Config ────────────────────────────────────────────────────────────
// Replace these with your real values from https://emailjs.com/
const EMAILJS_SERVICE_ID  = "service_zmewyd5";
const EMAILJS_TEMPLATE_ID = "template_6nwi09m";
const EMAILJS_PUBLIC_KEY  = "OodwfQQRGmov2PpD0";
// ───────────────────────────────────────────────────────────────────────────────

export function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind or just want to say hi? Feel free to reach out!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

            <GlassCard delay={0.1} hover={false} className="flex items-center gap-4 p-5">
              <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Email</div>
                <a href="mailto:vemulasailahith@gmail.com" className="text-white hover:text-cyan-400 transition-colors font-medium">
                  vemulasailahith@gmail.com
                </a>
              </div>
            </GlassCard>

            <GlassCard delay={0.2} hover={false} className="flex items-center gap-4 p-5">
              <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400 shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Phone</div>
                <a href="tel:+919100756525" className="text-white hover:text-teal-400 transition-colors font-medium">
                  +91 9100756525
                </a>
              </div>
            </GlassCard>

            <GlassCard delay={0.3} hover={false} className="flex items-center gap-4 p-5">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Location</div>
                <div className="text-white font-medium">Kanuru, Vijayawada, India</div>
              </div>
            </GlassCard>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <GlassCard delay={0.4} hover={false}>
              {/* Success State */}
              {status === "success" && (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <CheckCircle size={56} className="text-teal-400" />
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-gray-400">Thanks for reaching out. I'll get back to you soon.</p>
                  <Button variant="outline" size="sm" onClick={() => setStatus("idle")}>
                    Send Another
                  </Button>
                </div>
              )}

              {/* Error State */}
              {status === "error" && (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <XCircle size={56} className="text-red-400" />
                  <h3 className="text-2xl font-bold text-white">Something went wrong</h3>
                  <p className="text-gray-400">Please try again or email me directly at vemulasailahith@gmail.com</p>
                  <Button variant="outline" size="sm" onClick={() => setStatus("idle")}>
                    Try Again
                  </Button>
                </div>
              )}

              {/* Form */}
              {(status === "idle" || status === "loading") && (
                <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="from_name" className="text-sm font-medium text-gray-300">Your Name</label>
                      <input
                        type="text"
                        id="from_name"
                        name="from_name"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="from_email" className="text-sm font-medium text-gray-300">Your Email</label>
                      <input
                        type="email"
                        id="from_email"
                        name="from_email"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                      placeholder="Project Inquiry"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all resize-none"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>

                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    type="submit"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader size={18} className="mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2" size={18} />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
