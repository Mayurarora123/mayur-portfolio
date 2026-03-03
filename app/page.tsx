"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14">
        {/* Top strip */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Full-Stack</Badge>
            <Badge variant="secondary">.NET</Badge>
            <Badge variant="secondary">SQL Server</Badge>
            <Badge variant="secondary">React / Next.js</Badge>
          </div>

          <div className="hidden sm:flex gap-2">
            <Button variant="ghost" asChild>
              <a href="#projects">Projects</a>
            </Button>
            <Button variant="ghost" asChild>
              <a href="#experience">Experience</a>
            </Button>
            <Button variant="ghost" asChild>
              <a href="#contact">Contact</a>
            </Button>
          </div>
        </div>

        {/* Hero */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm text-muted-foreground"
            >
              Building reliable systems, clean UI, and production-ready reports.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight"
            >
              Hi, I’m Mayur — a{" "}
              <span className="text-muted-foreground">Full-Stack / .NET</span>{" "}
              developer.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              I build web apps, APIs, databases, and reports with a focus on
              correctness, performance, and maintainability.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Button asChild>
                <a href="#contact">Contact me</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="#projects">View projects</a>
              </Button>
              <Button variant="outline" asChild>
                <a
                  href="https://github.com/Mayurarora123"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a
                  href="https://www.linkedin.com/in/aroramayur/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </Button>
              <Button variant="outline" asChild>
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                Resume (PDF)
              </a>
              </Button>
            </motion.div>
          </div>

          {/* Right column cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="grid gap-4"
          >
            <Card className="p-5">
              <p className="text-sm text-muted-foreground">Currently</p>
              <p className="mt-2 text-base">
                Working on .NET + SQL Server apps, reports, and data pipelines.
              </p>
            </Card>

            <Card className="p-5">
              <p className="text-sm text-muted-foreground">
                What I like shipping
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="outline">APIs</Badge>
                <Badge variant="outline">Dashboards</Badge>
                <Badge variant="outline">SQL & Stored Procs</Badge>
                <Badge variant="outline">Automation</Badge>
                <Badge variant="outline">Reporting</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <p className="text-sm text-muted-foreground">Tech</p>
              <p className="mt-2 text-sm text-muted-foreground">
                C#, ASP.NET, SQL Server, React, Next.js, Git, CI/CD
              </p>
            </Card>
          </motion.div>
        </div>

        <section id="about" className="mt-16">
        <h2 className="text-2xl font-semibold">About</h2>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <p className="text-sm text-muted-foreground">The short version</p>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              I’m a developer who enjoys building reliable systems end-to-end — backend
              APIs, databases, and clean UIs. I started as a Java developer and now work
              primarily in .NET with SQL Server, focusing on production-quality work
              (features, reporting, debugging, and deployments).
            </p>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              I care a lot about maintainability and correctness. If something breaks in
              production, I like being the person who can trace it, fix it, and make it
              harder to break next time.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <Badge variant="outline">Java → .NET</Badge>
              <Badge variant="outline">SQL-first thinker</Badge>
              <Badge variant="outline">Production debugging</Badge>
              <Badge variant="outline">Clean UI</Badge>
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-sm text-muted-foreground">Currently focused on</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-disc pl-4">
              <li>.NET + SQL Server (enterprise apps)</li>
              <li>Reporting &amp; analytics workflows</li>
              <li>Performance and reliability improvements</li>
              <li>Shipping clean UI in React/Next.js</li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              <Badge variant="secondary">Open to roles</Badge>
              <Badge variant="outline">Full-Stack</Badge>
              <Badge variant="outline">.NET</Badge>
              <Badge variant="outline">Backend</Badge>
            </div>
          </Card>
        </div>
      </section>

        {/* Tech Stack */}
        <section id="tech" className="mt-16">
          <h2 className="text-2xl font-semibold">Tech Stack</h2>
          <p className="mt-2 text-muted-foreground">
            Balanced across Java, .NET, frontend, databases, and tooling.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-5">
              <p className="text-sm text-muted-foreground">Backend</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="outline">C# / .NET</Badge>
                <Badge variant="outline">Java</Badge>
                <Badge variant="outline">REST APIs</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <p className="text-sm text-muted-foreground">Frontend</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="outline">React</Badge>
                <Badge variant="outline">Next.js</Badge>
                <Badge variant="outline">TypeScript</Badge>
                <Badge variant="outline">Tailwind</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <p className="text-sm text-muted-foreground">Database</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="outline">SQL Server</Badge>
                <Badge variant="outline">MySQL</Badge>
                <Badge variant="outline">Stored Procs</Badge>
                <Badge variant="outline">Optimization</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <p className="text-sm text-muted-foreground">Tools</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="outline">Git</Badge>
                <Badge variant="outline">VS / VS Code</Badge>
                <Badge variant="outline">CI/CD</Badge>
                <Badge variant="outline">Reporting</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* Projects (UPDATED) */}
        <section id="projects" className="mt-16">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <p className="mt-2 text-muted-foreground">
            A few things I’ve built — I like projects that combine real-world
            constraints, clean engineering, and measurable outcomes.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium">DocP</p>
                <Badge variant="secondary">Featured</Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                AI-driven document parsing to convert messy, unstructured files
                into clean, searchable data. Built around OCR + NLP pipelines
                with a focus on accuracy and repeatability.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">Python</Badge>
                <Badge variant="outline">OCR</Badge>
                <Badge variant="outline">NLP</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <p className="font-medium">Traffic Sign Recognition</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Trained a CNN model on a 43-class dataset and shipped it as a
                simple app that supports image uploads and real-time testing.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">TensorFlow</Badge>
                <Badge variant="outline">CNN</Badge>
                <Badge variant="outline">Streamlit</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <p className="font-medium">Live Stream Face Recognition</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Real-time face recognition for video streams with an emphasis on
                performance and stable inference in live conditions.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">Python</Badge>
                <Badge variant="outline">OpenCV</Badge>
                <Badge variant="outline">Real-time</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* Experience (UPDATED) */}
        <section id="experience" className="mt-12">
          <h2 className="text-2xl font-semibold">Experience</h2>
          <p className="mt-2 text-muted-foreground">
            I’ve shipped software in enterprise environments across Java and .NET
            — from backend services and databases to reporting and deployments.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">CHSR</p>
                  <p className="text-sm text-muted-foreground">
                    .NET Developer • Albany, NY
                  </p>
                </div>
                <Badge variant="secondary">Current</Badge>
              </div>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                Building and maintaining .NET + SQL Server systems used for
                program operations and reporting. I work end-to-end: database
                logic, app features, reporting, and production fixes — plus
                deploying updates via Azure App Services.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">C# / .NET</Badge>
                <Badge variant="outline">ASP.NET MVC</Badge>
                <Badge variant="outline">SQL Server</Badge>
                <Badge variant="outline">DevExpress</Badge>
                <Badge variant="outline">Azure App Services</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">CHSR</p>
                  <p className="text-sm text-muted-foreground">
                    .NET Developer Intern
                  </p>
                </div>
                <Badge variant="outline">2025</Badge>
              </div>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                Focused on feature delivery and report updates — working closely
                with data, stored procedures, and UI components. This is where I
                built strong habits for debugging and maintaining production
                systems.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">Entity Framework</Badge>
                <Badge variant="outline">REST APIs</Badge>
                <Badge variant="outline">SSMS</Badge>
                <Badge variant="outline">Git</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">L&amp;T Infotech</p>
                  <p className="text-sm text-muted-foreground">
                    Software Developer • 3.5 yrs
                  </p>
                </div>
                <Badge variant="outline">Java</Badge>
              </div>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                Started my career building and supporting enterprise applications
                in Java. Learned how to ship reliably in real production
                environments, collaborate in Agile, and debug issues under time
                pressure.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">Java</Badge>
                <Badge variant="outline">Linux</Badge>
                <Badge variant="outline">Agile</Badge>
                <Badge variant="outline">Performance</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* Education (ADDED) */}
        <section id="education" className="mt-12">
          <h2 className="text-2xl font-semibold">Education</h2>
          <p className="mt-2 text-muted-foreground">
            Strong CS fundamentals + graduate-level depth in modern software and
            data.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="p-5">
              <p className="font-medium">University at Albany, SUNY</p>
              <p className="mt-1 text-sm text-muted-foreground">
                M.S. Computer Science • Albany, NY
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Focused on building practical systems and sharpening engineering
                depth across databases, software design, and applied ML.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">CS</Badge>
                <Badge variant="outline">Databases</Badge>
                <Badge variant="outline">AI/ML</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <p className="font-medium">
                University of Petroleum &amp; Energy Studies
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                B.Tech Computer Science • Dehradun, India
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Built the foundation: programming, data structures, databases,
                and core CS concepts.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">DSA</Badge>
                <Badge variant="outline">OOP</Badge>
                <Badge variant="outline">DBMS</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* Contact */}
          <section id="contact" className="mt-12">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-2 text-muted-foreground">
            Want to build something together? Reach out — I reply fast.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href="mailto:Aroramayur20@gmail.com">Email me</a>
            </Button>

            <Button variant="outline" asChild>
              <a href="https://www.linkedin.com/in/aroramayur/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </Button>

            <Button variant="outline" asChild>
              <a href="https://github.com/Mayurarora123" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </Button>
          </div>
        </section>

        <footer className="mt-24 border-t border-border/40 pt-8 text-sm text-muted-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            
            <div>
              <p className="font-medium text-foreground">
                Mayur Arora
              </p>
              <p className="mt-1">
                Full-Stack Software Developer — Java • .NET • SQL • React
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <a
                href="https://github.com/Mayurarora123"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/aroramayur/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground transition-colors"
              >
                Resume
              </a>
            </div>
          </div>

          <div className="mt-8 text-xs text-muted-foreground/70">
            © {new Date().getFullYear()} Mayur Arora. Built with Next.js + Tailwind.
          </div>
        </div>
      </footer>
      </div>
    </main>
  );
}