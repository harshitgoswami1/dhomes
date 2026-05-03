"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

const subjectOptions = [
  "General Enquiry",
  "Property Purchase",
  "Property Rental",
  "Property Valuation",
  "Investment Advice",
  "Other",
];

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    /* Replace with your actual API route / email service */
    await new Promise((r) => setTimeout(r, 1200));

    toast.success("Message sent! We'll be in touch within one business day.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const inputClass =
    "w-full px-4 py-3.5 text-sm border border-white/[0.08] bg-[#141414] text-white outline-none focus:border-[#c9a84c] focus:bg-[#1a1a1a] transition-all duration-200 placeholder:text-white/25";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-medium tracking-wide text-white/50 uppercase mb-2">
            Full Name <span className="text-[#c9a84c]">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="John Doe"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium tracking-wide text-white/50 uppercase mb-2">
            Email Address <span className="text-[#c9a84c]">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="john@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-medium tracking-wide text-white/50 uppercase mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium tracking-wide text-white/50 uppercase mb-2">
            Subject <span className="text-[#c9a84c]">*</span>
          </label>
          <select
            name="subject"
            value={form.subject}
            onChange={handleChange}
            required
            className={cn(inputClass, "appearance-none cursor-pointer")}
          >
            <option value="" disabled>
              Select a subject
            </option>
            {subjectOptions.map((s) => (
              <option key={s} value={s} className="bg-[#1a1a1a] text-white">
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium tracking-wide text-white/50 uppercase mb-2">
          Message <span className="text-[#c9a84c]">*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={6}
          placeholder="Tell us about your property requirements..."
          className={cn(inputClass, "resize-none")}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 w-full py-4 bg-[#c9a84c] hover:bg-[#a8882a] disabled:opacity-60 text-white text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
