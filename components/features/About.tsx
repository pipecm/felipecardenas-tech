import React from "react";

export default function About() {
  const highlights = [
    {
      title: "Experience",
      value: "15+",
      description: "years in software development",
    },
    {
      title: "Specialization",
      value: "Full Stack",
      description: "software development",
    },
    {
      title: "Main Degree",
      value: "Computer Engineering",
      description: "Universidad de Concepción, Chile",
    },
  ];

  const technologies = [
    "Java 8+",
    "Spring Framework",
    "React",
    "Docker",
    "AWS",
    "Jenkins",
  ];

  return (
    <section id="about" className="section bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary rounded mb-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Main Content */}
          <div className="space-y-6">
            <p className="text-text-light text-lg leading-relaxed">
              I am a passionate software engineer with <strong>15+ years of experience</strong> in developing
              high-quality software solutions. My expertise spans across the entire software development lifecycle,
              from architecture and design to implementation and deployment.
            </p>

            <p className="text-text-light text-lg leading-relaxed">
              I specialize in <strong>Java 8+, Spring Framework, React, Docker, AWS, and Jenkins</strong>,
              enabling me to build robust, scalable applications. I have extensive experience working with
              <strong> internationally distributed agile and cross-functional teams</strong> across various industries.
            </p>

            <p className="text-text-light text-lg leading-relaxed">
              My approach to software development emphasizes <strong>problem-solving skills</strong> and a
              willingness to learn new technologies. I believe in writing clean, maintainable code and following
              industry best practices to deliver exceptional software solutions.
            </p>

            <p className="text-text-light text-lg leading-relaxed">
              Addittionally, I am interested in diving deeper in topics like <strong>DevOps</strong>, <strong>Cloud
                Architecting</strong> and <strong> Artificial Intelligence (AI)</strong>.
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 gap-4">
              {highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="bg-gray-50 rounded-lg p-6 border border-gray-100"
                >
                  <h3 className="text-sm font-semibold text-text-light uppercase tracking-wide mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-2xl md:text-3xl font-bold text-primary mb-1">
                    {highlight.value}
                  </p>
                  <p className="text-text-light">{highlight.description}</p>
                </div>
              ))}
            </div>

            {/* Core Technologies */}
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-text uppercase tracking-wide mb-4">
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block bg-white px-3 py-1.5 rounded-full text-sm font-medium text-text border border-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}