"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { MessageCircle } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus("success")
        setFormData({ name: "", email: "", message: "" })
        setTimeout(() => setStatus("idle"), 3000)
      } else {
        setStatus("error")
        setTimeout(() => setStatus("idle"), 3000)
      }
    } catch (error) {
      console.error("[v0] Contact form error:", error)
      setStatus("error")
      setTimeout(() => setStatus("idle"), 3000)
    }
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, how can I help you?\n\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`,
    )
    window.open(`https://wa.me/252612074218?text=${message}`, "_blank")
  }

  return (
    <Card className="p-8 md:p-10 text-left">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <Input
            id="name"
            type="text"
            placeholder="Your name"
            className="text-base py-3"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            className="text-base py-3"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium">
            Message
          </label>
          <Textarea
            id="message"
            placeholder="Hi, how can I help you?"
            rows={5}
            className="text-base py-3"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button type="submit" size="lg" disabled={status === "loading"} className="flex-1">
            {status === "loading" ? "Sending..." : status === "success" ? "Sent!" : "Send Message"}
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={handleWhatsApp}
            disabled={!formData.name || !formData.message}
            className="flex-1 bg-transparent"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Send via WhatsApp
          </Button>
        </div>
        {status === "error" && (
          <p className="text-destructive text-sm text-center">Failed to send message. Please try again.</p>
        )}
      </form>
    </Card>
  )
}
