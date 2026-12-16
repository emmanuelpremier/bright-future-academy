"use client";

import { useState } from "react";
import { Lock, LogIn, Mail } from "lucide-react";
import { portal, school } from "@/lib/school";

const inputClass =
  "h-12 w-full rounded-xl border border-navy/15 bg-white py-3 pl-11 pr-4 text-sm text-navy placeholder:text-slate/50 focus:border-gold focus:ring-2 focus:ring-gold/30 focus:outline-none";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // TODO: Implement authentication
    if (formData.username === "admin" && formData.password === "admin123") {
      window.location.href = "/admin/dashboard";
    } else if (formData.username === "teacher" && formData.password === "teacher123") {
      window.location.href = "/teacher/dashboard";
    } else if (formData.username === "parent" && formData.password === "parent123") {
      window.location.href = "/parent/dashboard";
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate={false}>
      <div>
        <label
          htmlFor="username"
          className="mb-2 block text-sm font-medium text-navy"
        >
          {portal.usernameLabel}
        </label>
        <div className="relative">
          <Mail
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate/60"
          />
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            required
            placeholder={portal.usernamePlaceholder}
            className={inputClass}
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            aria-describedby={error ? "login-error" : undefined}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-navy"
        >
          {portal.passwordLabel}
        </label>
        <div className="relative">
          <Lock
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate/60"
          />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            placeholder={portal.passwordPlaceholder}
            className={inputClass}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            aria-describedby={error ? "login-error" : undefined}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          id="remember-me"
          name="remember-me"
          type="checkbox"
          className="h-4 w-4 rounded border-navy/20 accent-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2"
        />
        {/* TODO: wire up in the backend phase */}
        <label htmlFor="remember-me" className="text-sm text-slate">
          {portal.rememberLabel}
        </label>
      </div>

      {error && (
        <div
          id="login-error"
          role="alert"
          className="rounded-xl border border-[#F2B8B5] bg-[#FDF2F2] px-4 py-3 text-sm text-[#B42318]"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0F2A44] px-7 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1B3A5C] hover:shadow-lg hover:shadow-[#0F2A44]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6B2F]/50 focus-visible:ring-offset-2 motion-reduce:transition-none"
      >
        <LogIn size={16} aria-hidden="true" />
        <span>{portal.submitLabel}</span>
      </button>

      <p className="pt-1 text-center text-xs leading-relaxed text-slate">
        {portal.forgotPrefix}{" "}
        <a
          href={`tel:${school.phones[0].replace(/\s/g, "")}`}
          className="whitespace-nowrap font-semibold text-navy transition-colors hover:text-[#9A6B2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 rounded-sm"
        >
          {school.phones[0]}
        </a>
        {portal.forgotSuffix}
      </p>
    </form>
  );
}
