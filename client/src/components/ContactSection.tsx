import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, Calendar, Download } from "lucide-react";
import BookingModal from "./BookingModal";
import ContactFormModal from "./ContactFormModal";

export default function ContactSection() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-[#0B1B32] via-[#1a2744] to-[#6C63FF] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(108,99,255,0.2),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,224,255,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            Let's Connect and Build{" "}
            <span className="bg-gradient-to-r from-[#00E0FF] to-[#6C63FF] bg-clip-text text-transparent">
              Something Visionary
            </span>
          </h2>
          <p className="text-lg text-white/70 mb-12">
            Whether you're looking to collaborate on innovative products or discuss product
            strategy, I'd love to hear from you.
          </p>

          <div className="space-y-4 mb-12">
            {/* Email Me — opens contact form */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0 }}
              onClick={() => setContactOpen(true)}
              className="group w-full flex items-center justify-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 hover:bg-white/20 transition-all"
              data-testid="button-email-me"
            >
              <Mail className="h-5 w-5 text-white" />
              <span className="text-white font-medium">Email Me</span>
              <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-white">→</span>
            </motion.button>

            {/* LinkedIn */}
            <motion.a
              href="https://www.linkedin.com/in/naval-kishore-b9922319/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="group flex items-center justify-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 hover:bg-white/20 transition-all"
              data-testid="link-linkedin"
            >
              <Linkedin className="h-5 w-5 text-white" />
              <span className="text-white font-medium">Connect on LinkedIn</span>
              <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-white">→</span>
            </motion.a>

            {/* GitHub */}
            <motion.a
              href="https://github.com/n2knaval"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="group flex items-center justify-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 hover:bg-white/20 transition-all"
              data-testid="link-github"
            >
              <Github className="h-5 w-5 text-white" />
              <span className="text-white font-medium">View GitHub Profile</span>
              <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-white">→</span>
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-white text-[#0B1B32] hover:bg-white/90 min-w-[200px]"
              data-testid="button-book-meeting"
              onClick={() => setBookingOpen(true)}
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book a Meeting
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 min-w-[200px]"
              data-testid="button-download-resume-footer"
              onClick={() => console.log("Download resume clicked")}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
      <ContactFormModal open={contactOpen} onOpenChange={setContactOpen} />
    </section>
  );
}
