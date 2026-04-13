import React from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/pipecm",
      icon: Github,
      color: "hover:text-black",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/felipecardenasm",
      icon: Linkedin,
      color: "hover:text-blue-600",
    },
    {
      name: "Email",
      href: "mailto:felipecardenastech@outlook.com",
      icon: Mail,
      color: "hover:text-primary",
    },
  ];

  return (
    <section id="home" className="section bg-gradient-to-br from-blue-50 to-green-50 min-h-screen flex items-center">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Content */}
          <div>
            {/* Greeting */}
            <h2 className="text-lg md:text-xl text-secondary font-semibold mb-2">
              Hello, I&apos;m
            </h2>

            {/* Name */}
            <h1 className="text-4xl md:text-6xl font-bold text-text mb-4">
              Felipe Cárdenas
            </h1>

            {/* Title */}
            <p className="text-xl md:text-2xl text-text-light mb-6">
              Full Stack Developer based in{" "}
              <span className="text-primary font-semibold">Santiago, Chile</span>
            </p>

            {/* Description */}
            <p className="text-text-light text-lg mb-8 leading-relaxed">
              Building modern, scalable web applications with 15+ years of experience in
              software development. Passionate about clean code, innovative solutions,
              troubleshooting and continuous learning.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              <span className="text-text-light text-sm font-medium">Connect with me:</span>
              <div className="flex items-center gap-4">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-text ${link.color} transition-colors`}
                      aria-label={link.name}
                    >
                      <Icon className="h-6 w-6" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Resume Download */}
            <div className="mt-8">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors font-medium"
              >
                <Download className="h-5 w-5" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <img
                  src="/images/felipe.jpeg"
                  alt="Felipe Cardenas"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}