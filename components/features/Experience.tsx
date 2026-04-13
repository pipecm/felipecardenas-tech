import React from "react";
import { Briefcase } from "lucide-react";

interface Experience {
  company: string;
  role: string;
  period: string;
  responsibilities?: string[];
}

const experiences: Experience[] = [
  {
    company: "Nisum",
    role: "Senior Backend Software Developer",
    period: "September 2024 – March 2026",
    responsibilities: [
      "Developed, tested, troubleshooted and deployed multiple backend features for the microservices platform of BCI bank (Chile) using Java 11, Spring Boot, GitHub, Jenkins, JUnit, Spock, Cucumber, JMeter and Microsoft Azure",
      "Implemented event-driven asynchronous communication between microservices using Azure Service Bus topics, replacing synchronous REST communication",
      "Reduced lost messages by 20%, decreased transaction-related complaints, and increased the reliability of the BCI cashback platform"
    ],
  },
  {
    company: "Freelance work",
    role: "Senior Backend Software Developer",
    period: "October 2023 – September 2024",
    responsibilities: [
      "Developed personal projects that increased hands-on experience with both frontend and backend technologies",
      "Worked with Amazon Web Services (AWS), Jenkins, Spring Security, JWT, JavaScript, TypeScript and React"
    ],
  },
  {
    company: "Globant",
    role: "Senior Backend Software Developer",
    period: "July 2019 – September 2023",
    responsibilities: [
      "Developed, tested, troubleshooted and deployed several RESTful APIs & microservices features for multiple international customers using Java 8+, Spring, GitHub, Jenkins, JUnit, Mockito and Amazon Web Services (AWS)",
      "Created a procedure for automating the deployment of a datalake for Tottus supermarkets (Chile/Peru) using shell scripts and Google Cloud Platform (GCP) components",
      "Facilitated deployments in pre-productive and productive environments, reducing complexities and saving time"
    ],
  },
  {
    company: "Chattigo SpA",
    role: "Senior Backend Software Developer",
    period: "May 2018 – May 2019",
    responsibilities: [
      "Created, tested and fixed various backend features for Chattigo API including REST endpoints and database stored procedures with C#, Java and Microsoft SQL Server (Transact-SQL)",
      "Helped reduce time-to-market for launching features to end users",
      "Performed research tasks and proofs of concept with technologies like MuleSoft and Spring Boot, helping analyze future integrations, implementations and migrations"
    ],
  },
  {
    company: "Sonda S.A.",
    role: "Support Engineer",
    period: "March 2016 – May 2017",
    responsibilities: [
      "Provided support for on-premises server management (Red Hat Linux and Windows Server) including performance monitoring, patching and software upgrading for Chilean banking clients' platforms",
      "Created utility backend applications with Java and Oracle Database to create and manage server performance reports with more complete and precise information"
    ],
  },
  {
    company: "Practia Consulting",
    role: "Consultant",
    period: "October 2015 – March 2016",
    responsibilities: [
      "Supported the development, tests and troubleshooting of backend platforms of Telefonica and Amdocs using Oracle Service Bus",
      "Helped speed up many integrations between SOAP services"
    ],
  },
  {
    company: "Tivit",
    role: "Software Developer",
    period: "September 2014 – May 2015",
    responsibilities: [
      "Developed and troubleshooted several features of the corporate Web application of the Chilean Social Security Institute (IPS) using Java and Oracle Database",
      "Resolved and updated many application issues in production for correct performance"
    ],
  },
  {
    company: "Tata Consultancy Services",
    role: "Software Developer",
    period: "September 2013 – August 2014",
    responsibilities: [
      "Developed and tested a Java application for gigabyte-scale file uploading and storage for the Chilean Superintendence of Banks and Financial Institutions, easing management of data analytics tasks",
      "Fixed and debugged features of an inventory management application for the Chilean Safety Association with Java and AS400 database"
    ],
  },
  {
    company: "Proeff Ingeniería Ltda.",
    role: "Software Developer",
    period: "October 2009 – September 2013",
    responsibilities: [
      "Created and deployed many frontend and backend components for several web applications with Genexus and AS400 database",
      "Collaborated in the design, development and support of Listplus, a web application that was the company's first own product, sold to 30+ clients in Chile and other countries between 2011 and 2013",
      "Performed SOAP integrations, database updates and bug fixing as needed"
    ],
  },
  {
    company: "Parallel Chile S.A.",
    role: "Junior Software Developer",
    period: "January 2009 – May 2009",
    responsibilities: [
      "Developed new frontend and backend components with PHP, MySQL, HTML and CSS for the billing system of the company",
      "Enabled the launch of new features and adapting the platform for resale customers"
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-primary rounded mb-6"></div>
          <p className="text-text-light text-lg">
            My professional journey across multiple companies and industries.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gray-200 hidden md:block"></div>

          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-4 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
              >
                {/* Timeline Dot (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-sm"></div>

                {/* Content */}
                <div className={`md:w-5/12 ${index % 2 === 0 ? "md:text-left md:pr-8" : "md:text-left md:pl-8"}`}>
                  <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    {/* Icon */}
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="h-5 w-5 text-primary" />
                      <h3 className="font-bold text-text">{experience.company}</h3>
                    </div>

                    {/* Role */}
                    <h4 className="text-lg font-semibold text-primary mb-2">
                      {experience.role}
                    </h4>

                    {/* Period */}
                    <p className="text-text-light text-sm mb-3">
                      {experience.period}
                    </p>

                    {/* Responsibilities */}
                    {experience.responsibilities && (
                      <ul className="text-text-light text-sm space-y-2 mt-3">
                        {experience.responsibilities.map((responsibility, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}