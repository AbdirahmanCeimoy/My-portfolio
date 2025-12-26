"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { experiences } from "@/lib/data"

const badgeColors = {
  gold: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  silver: "bg-gray-400/10 text-gray-600 border-gray-400/20",
  blue: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  green: "bg-green-500/10 text-green-600 border-green-500/20",
}

export default function ExperienceSection() {
  const [currentExperienceIndex, setCurrentExperienceIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentExperienceIndex((prev) => (prev + 1) % experiences.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const nextExperience = () => {
    setCurrentExperienceIndex((prev) => (prev + 1) % experiences.length)
  }

  const prevExperience = () => {
    setCurrentExperienceIndex((prev) => (prev - 1 + experiences.length) % experiences.length)
  }

  const currentExperience = experiences[currentExperienceIndex]
  const isSomnog = currentExperience?.id === "somnog-8"

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24" id="experience">
      <div className="text-center mb-12 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
        <p className="text-muted-foreground mt-4">Professional growth and milestones</p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <button
          onClick={prevExperience}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 -translate-x-4 md:-translate-x-12 bg-primary hover:bg-primary/90 text-white rounded-full p-3 shadow-lg transition-all hover:scale-110"
          aria-label="Previous experience"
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
          onClick={nextExperience}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 translate-x-4 md:translate-x-12 bg-primary hover:bg-primary/90 text-white rounded-full p-3 shadow-lg transition-all hover:scale-110"
          aria-label="Next experience"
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

        <div className="space-y-8">
          {/* Badge */}
          <div className="flex justify-center">
            <Badge
              className={`${badgeColors[currentExperience.badgeType]} text-lg px-6 py-2 ${
                isSomnog ? "ring-1 ring-slate-300/30 bg-slate-50 shadow-lg" : ""
              }`}
            >
              {currentExperience.badge}
            </Badge>
          </div>

          {/* Experience Details */}
          <div className="text-center space-y-6 px-4 ">
            <h3 className="text-3xl md:text-4xl font-bold">{currentExperience.title}</h3>
            <p className="text-lg text-primary font-medium">{currentExperience.role}</p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-3xl mx-auto">
              {currentExperience.description}
            </p>
          </div>

          {/* Image Gallery */}
          {<div className={`grid grid-cols-1 md:grid-cols-3 ${isSomnog ? "gap-6" : "gap-4"} mt-15`}>
            {currentExperience.images.map((image, index) => (
              <div
                key={index}
                className={`relative ${isSomnog ? "h-56 md:h-72" : "h-48 md:h-64"} rounded-2xl overflow-hidden ${
                  isSomnog ? "shadow-2xl ring-1 ring-slate-200/30" : "shadow-xl"
                } border border-border group`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${currentExperience.title} - Image ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-400"
                />
              </div>
            ))}
          </div> }

          <div className="flex gap-2 justify-center pt-4 t-4">
            {experiences.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentExperienceIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentExperienceIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                }`}
                aria-label={`Go to experience ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
