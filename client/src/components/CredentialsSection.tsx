"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import certificationImage from "@assets/Naval_AIML_Certification_1773222652293.png";
import iiitLogo from "@assets/IIIT_Hyderabad_Logo-e1655116937986_1773224238046.jpg";
import iplLogo from "@assets/Institute_of_Product_Leadership_1773223632944.png";
import shaazLogo from "@assets/Shaaz-College-Of-Engineering-Technology-Ranga-Reddy_1773224036822.jpg";
import { Eye, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

function getIPLStatus(): string {
  const decemberEnd = new Date(2026, 11, 31);
  const today = new Date();
  
  if (today > decemberEnd) {
    return "Completed";
  }
  return "Currently Pursuing";
}

const credentials = [
  {
    id: "mba",
    type: "education",
    title: "MBA in Product Leadership",
    subtitle: "Institute of Product Leadership",
    institution: "Institute of Product Leadership (IPL)",
    logo: iplLogo,
    duration: "2024 - 2026",
    status: getIPLStatus(),
    details: [
      { label: "Program", value: "Master of Business Administration in Product Leadership" },
      { label: "Duration", value: "2024 - 2026" },
      { label: "Status", value: getIPLStatus() },
    ],
    hasModal: false,
  },
  {
    id: "aiml",
    type: "certification",
    title: "PG Certification in AI & ML",
    subtitle: "IIIT Hyderabad",
    institution: "International Institute of Information Technology Hyderabad",
    logo: iiitLogo,
    duration: "Nov 2023 - Sept 2024",
    status: "Certificate of Merit",
    details: [
      { label: "Program", value: "Postgraduate Certification Program in AI and Machine Learning" },
      { label: "Duration", value: "November 2023 - September 2024" },
      { label: "Achievement", value: "Certificate of Merit - Excellent Performance" },
    ],
    hasModal: true,
    image: certificationImage,
  },
  {
    id: "shaaz",
    type: "education",
    title: "Bachelor of Technology",
    subtitle: "Electrical & Electronics Engineering",
    institution: "Shaaz College of Engineering and Technology",
    logo: shaazLogo,
    duration: "2002 - 2006",
    status: "Completed",
    details: [
      { label: "Field", value: "Electrical & Electronics Engineering" },
      { label: "Duration", value: "2002 - 2006" },
      { label: "Status", value: "Completed" },
    ],
    hasModal: false,
  },
];

export default function CredentialsSection() {
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground mb-3">
            Credentials & <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">Certifications</span>
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Continuous learning and professional development through education
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {credentials.map((credential, index) => {
              return (
                <motion.div
                  key={credential.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-card border border-card-border rounded-lg p-6 hover-elevate h-full flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-heading font-bold text-sm text-foreground mb-1">
                        {credential.title}
                      </h3>
                      <p className="text-xs text-muted-foreground font-medium">
                        {credential.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center justify-center h-6 w-6 rounded-lg flex-shrink-0">
                      <img
                        src={credential.logo}
                        alt={credential.institution}
                        className="h-full w-full object-contain"
                        data-testid={`logo-${credential.id}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 flex-1">
                    {credential.details.map((detail, i) => (
                      <div key={i}>
                        <p className="text-xs font-semibold text-foreground">
                          {detail.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {detail.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                    <p className="text-xs font-semibold text-primary">
                      {credential.status}
                    </p>
                    {credential.hasModal && (
                      <button
                        onClick={() => setShowCertificate(true)}
                        className="p-1 hover:bg-muted rounded-lg transition-colors flex-shrink-0"
                        data-testid="button-view-certification"
                        aria-label="View certification document"
                      >
                        <Eye className="h-4 w-4 text-primary" />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <Dialog open={showCertificate} onOpenChange={setShowCertificate}>
        <DialogContent className="max-w-3xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-bold text-lg text-foreground">
              AIML Certification from IIIT Hyderabad
            </h3>
            <button
              onClick={() => setShowCertificate(false)}
              className="p-1 hover:bg-muted rounded-lg"
              data-testid="button-close-certification"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex justify-center p-4">
            <img
              src={certificationImage}
              alt="AIML Certification from IIIT Hyderabad"
              className="w-full rounded-lg"
              data-testid="img-aiml-certification"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
