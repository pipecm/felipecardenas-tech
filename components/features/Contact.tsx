import React from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import Button from "@/components/ui/Button";

interface ContactLink {
  name: string;
  value: string;
  href: string;
  icon: React.ElementType;
  color: string;
}

const contactLinks: ContactLink[] = [
  {
    name: "Email",
    value: "felipecardenastech@outlook.com",
    href: "mailto:felipecardenastech@outlook.com",
    icon: FaEnvelope,
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/felipecardenasm",
    href: "https://linkedin.com/in/felipecardenasm",
    icon: FaLinkedin,
    color: "bg-blue-50 text-blue-700",
  },
  {
    name: "GitHub",
    value: "github.com/pipecm",
    href: "https://github.com/pipecm",
    icon: FaGithub,
    color: "bg-gray-50 text-gray-800",
  },
  {
    name: "WhatsApp",
    value: "+569 9137 5873",
    href: "https://wa.me/56991375873",
    icon: FaWhatsapp,
    color: "bg-green-50 text-green-600",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-primary rounded mb-6"></div>
          <p className="text-text-light text-lg">
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {contactLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1"
              >
                {/* Icon */}
                <div className={`w-12 h-12 ${link.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>

                {/* Name */}
                <h3 className="font-semibold text-text mb-1">
                  {link.name}
                </h3>

                {/* Value */}
                <p className="text-text-light text-sm break-all">
                  {link.value}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}