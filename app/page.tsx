"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Github, Linkedin, Facebook, MessageCircle, ExternalLink, Menu, X } from "lucide-react"
import Image from "next/image"
import ContactForm from "@/components/contact-form"
import ExperienceSection from "@/components/experience-section"
import { technologies, projects, navLinks, socialLinks, contactInfo, experiences } from "@/lib/data"
import { useState, useEffect } from "react"

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)

  const closeMobileMenu = () => setMobileMenuOpen(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % projects.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const currentProject = projects[currentProjectIndex]
  const topImages = experiences.flatMap((e) => e.images || []).slice(0, 4)

  return (
    <div className="min-h-screen bg-background w-full">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background backdrop-blur-sm border-b border-border z-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between w-full">
            <div className="relative w-14 h-14 md:w-16 md:h-16">
              <Image src="/images/loga.png" alt="Ceymoy Logo" fill className="object-contain" priority />
            </div>

            <div className="hidden md:flex gap-6">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-primary transition-colors text-foreground">
                  {link.label}
                </a>
              ))}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-pressed={mobileMenuOpen}
              aria-label="Toggle menu"
              className={`md:hidden p-2 rounded-lg transition-colors ${
                mobileMenuOpen ? "text-primary-foreground shadow-lg" : "text-primary hover:bg-primary/10"
              }`}
              style={
                mobileMenuOpen
                  ? { backgroundImage: "linear-gradient(90deg, var(--color-primary), var(--color-secondary))" }
                  : undefined
              }
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
            <div
              className="md:hidden fixed inset-0 z-40 animate-fade-in"
              onClick={closeMobileMenu}
              style={{ backgroundImage: "linear-gradient(180deg, var(--color-primary), var(--color-secondary))" }}
            >
              <div className="absolute top-4 right-4">
                <button
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                  className="p-2 rounded-lg text-primary-foreground bg-background/20 hover:bg-background/30 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div
                className="flex flex-col items-center justify-center h-full space-y-4 px-8"
                onClick={(e) => e.stopPropagation()}
              >
                {navLinks.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="text-xl font-semibold hover:text-primary transition-all duration-300 text-foreground animate-fade-in-item hover:scale-105 text-center block"
                    style={{ animationDelay: `${index * 100}ms`, transform: 'rotate(-6deg) translateY(6px)', transformOrigin: 'center' }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}
      </nav>

      

      {/* Hero Section (full-bleed background, content aligned) */}
      <section className="w-full pt-32 pb-16 md:pt-40 md:pb-24" id="home">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-4 md:space-y-6 order-2 md:order-1 px-2 md:px-8">
            <div className="space-y-3 md:space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                Hello, I'm
                <br />
                <span className="text-primary">Abdirahman</span>
                <br />
                <span className="text-primary">Ceymoy</span>
              </h1>
              {/* <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground">
                Full-Stack Developer & UI/UX Designer crafting modern, scalable web experiences
              </p> */}
            </div>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              {(() => {
                const sentence =
                  "Full-Stack Developer & UI/UX Designer building modern, scalable & user-friendly applications. Browse my previous work using the buttons below.";
                const tokens = sentence.split(/(\s+)/);
                const perWord = 0.6; // seconds per word stagger
                const wordCount = tokens.filter((t) => t.trim()).length;
                const totalDuration = Math.max(1, wordCount * perWord);
                let wordIndex = 0;
                return tokens.map((tok, i) => {
                  if (tok.trim() === "") return <span key={i}>{tok}</span>
                  const delay = wordIndex * perWord
                  const style = { animationDelay: `${delay}s`, animationDuration: `${totalDuration}s` }
                  const el = (
                    <span key={i} className="word-anim" style={style}>
                      {tok}
                    </span>
                  )
                  wordIndex += 1
                  return el
                })
              })()}
            </p>
            <div className="flex gap-3 md:gap-4 flex-wrap">
              <Button size="lg" className="text-sm md:text-base" asChild>
                <a href="#projects">View My Work</a>
              </Button>
              <Button size="lg" variant="outline" className="text-sm md:text-base bg-transparent" asChild>
                <a href="#contact">Contact Me</a>
              </Button>
            </div>
          </div>
          <div className="flex justify-center order-1 md:order-2 px-2 md:px-8">
            <div className="relative w-full max-w-[280px] sm:max-w-sm md:max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image src="/images/maan.jpg" alt="Abdirahman Ceymoy" fill className="object-cover" priority />
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Top Images Gallery */}
      {/* <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12" id="gallery">
        <div>
          <div className="text-center mb-6">
            <h2 className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase">Gallery</h2>
            <h3 className="text-2xl font-bold">Top Images</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {topImages.map((src, i) => (
              <div key={i} className="relative w-full h-40 rounded-xl overflow-hidden shadow-md">
                <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Technologies Section */}
      <section className="bg-muted/50 py-6 md:py-10" id="technologies">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase">Technologies</h2>
            <h3 className="text-3xl md:text-4xl font-bold">My Tech Stack</h3>
            <p className="text-muted-foreground mt-4">Tools and technologies I use to bring ideas to life</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {technologies.map((tech) => (
              <Card
                key={tech}
                className="p-6 flex items-center justify-center text-center hover:shadow-lg transition-shadow"
              >
                <p className="font-medium text-sm">{tech}</p>
              </Card>
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-8 text-sm max-w-6xl mx-auto">
            Continuously exploring new technologies and frameworks to stay at the forefront of web development
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24" id="about">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/maanow-1.jpg"
                alt="Abdirahman Ceymoy - Full Stack Developer"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <h2 className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase">About Me</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Who I Am</h3>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Hello! I'm{" "}
                <strong className="text-foreground">
                  Abdirahman <span className="italic">Ceymoy</span>
                </strong>
                , a dedicated Full-Stack Developer with a passion for creating dynamic and responsive web applications.
              </p>
              <p>
                My expertise lies in the <strong className="text-foreground">MERN stack</strong> (MongoDB, Express.js,
                React, Node.js), <strong className="text-foreground">PHP</strong>,{" "}
                <strong className="text-foreground">Java Spring Boot</strong>, and{" "}
                <strong className="text-foreground">SQL databases</strong> like PostgreSQL and MySQL.
              </p>
              <p>
                I thrive on turning complex problems into elegant solutions and am always eager to learn new
                technologies and improve my skills. When I'm not coding, I enjoy exploring design trends and enhancing
                user experiences.
              </p>
              <p className="font-semibold text-foreground">Let's build something amazing together!</p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">💻</span>
                </div>
                <h4 className="font-bold">Full-Stack Development</h4>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">🎨</span>
                </div>
                <h4 className="font-bold">UI/UX Design</h4>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">🧩</span>
                </div>
                <h4 className="font-bold">Problem Solving</h4>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">📚</span>
                </div>
                <h4 className="font-bold">Continuous Learning</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <ExperienceSection />

      {/* Projects Section */}
      <section className="bg-muted/50 py-16 md:py-24" id="projects">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
            <p className="text-muted-foreground mt-4">Most recent work</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Navigation Arrows */}
            <button
              onClick={prevProject}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 -translate-x-4 md:-translate-x-12 bg-primary hover:bg-primary/90 text-white rounded-full p-3 shadow-lg transition-all hover:scale-110"
              aria-label="Previous project"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            <button
              onClick={nextProject}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 translate-x-4 md:translate-x-12 bg-primary hover:bg-primary/90 text-white rounded-full p-3 shadow-lg transition-all hover:scale-110"
              aria-label="Next project"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>

            {/* Project Card */}
            <div className="space-y-8">
              {/* Project Image */}
              <div className="relative w-full max-w-2xl mx-auto h-64 md:h-100 mx-auto max-w-6xl px-6 sm:px-6 rounded-2xl overflow-hidden shadow-2xl border border-border">
                <Image
                  src={currentProject.image || "/placeholder.svg"}
                  alt={currentProject.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Project Details */}
              <div className="text-center space-y-6 px-4">
                <h3 className="text-3xl md:text-4xl font-bold">{currentProject.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-3xl mx-auto">
                  {currentProject.description}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                  <Button size="lg" asChild>
                    <a href={currentProject.repoUrl || currentProject.liveUrl} target="_blank" rel="noopener noreferrer">
                      GitHub Repository
                      <ExternalLink className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                  <Button size="lg" asChild>
                    <a href={currentProject.liveUrl} target="_blank" rel="noopener noreferrer">
                      See Live
                      <ExternalLink className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Project Indicators */}
              <div className="flex gap-2 justify-center pt-4">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentProjectIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentProjectIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                    }`}
                    aria-label={`Go to project ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 md:py-24" id="contact">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div>
            <h2
              className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase animate-fade-in-item"
              style={{ animationDelay: "0ms" }}
            >
              Get in touch
            </h2>
            <h3
              className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in-item"
              style={{ animationDelay: "120ms" }}
            >
              Ready to Start Your Project?
            </h3>
            <p
              className="text-lg text-muted-foreground leading-relaxed animate-fade-in-item"
              style={{ animationDelay: "240ms" }}
            >
              I'm always excited to take on new challenges and collaborate on innovative projects. Let's discuss how we
              can work together.
            </p>
          </div>
          <ContactForm />
          <div className="flex flex-col gap-6 mt-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {socialLinks.map((link) => {
                const icons: Record<string, any> = { Github, Linkedin, Facebook }
                const Icon = icons[link.icon] ?? Github
                return (
                  <Button key={link.href} size="lg" asChild variant="outline" className="px-4">
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group">
                      <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                      <span className="text-sm">{link.label}</span>
                    </a>
                  </Button>
                )
              })}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild variant="outline">
                <a href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
            <p className="text-muted-foreground">
              Prefer email? Reach me directly at{" "}
              <a href={`mailto:${contactInfo.email}`} className="text-primary hover:underline">
                {contactInfo.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground max-w-6xl">
          <p>
            © 2025 Abdirahman <span className="italic">Ceymoy</span>. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
