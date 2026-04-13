import React from "react";

interface Skill {
  name: string;
  icon?: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Bootstrap" },
      { name: "React" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Java 8+" },
      { name: "Spring Framework" },
      { name: "Hibernate" },
      { name: "JUnit" },
      { name: "Mockito" },
      { name: "Spock" },
      { name: "Kafka" },
      { name: "Python" },
    ],
  },
  {
    title: "AI",
    skills: [
      { name: "Claude Code" },
      { name: "Antigravity" },
      { name: "CrewAI" },
      { name: "Ollama" }
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "Oracle" },
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "Microsoft SQL Server" },
      { name: "Redis" },
      { name: "MongoDB" },
    ],
  },
  {
    title: "DevOps",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Jenkins" },
      { name: "Kubernetes" },
      { name: "Docker" },
      { name: "Gradle" },
      { name: "SonarQube" },
      { name: "Selenium" },
      { name: "Cucumber" },
      { name: "JMeter" },
    ],
  },
  {
    title: "Cloud",
    skills: [
      { name: "Amazon Web Services (AWS)" },
      { name: "Google Cloud Platform (GCP)" },
      { name: "Microsoft Azure" },
    ],
  },
  {
    title: "Other",
    skills: [
      { name: "Object-Oriented Programming (OOP)" },
      { name: "Microservices" },
      { name: "SQL" },
      { name: "Scrum" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-primary rounded mb-6"></div>
          <p className="text-text-light text-lg">
            Technologies and tools I work with across the software development lifecycle.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-gray-50 rounded-lg p-6 border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Category Title */}
              <h3 className="text-lg font-bold text-primary mb-4">
                {category.title}
              </h3>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center bg-white px-3 py-1.5 rounded-full text-sm font-medium text-text border border-gray-200"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}