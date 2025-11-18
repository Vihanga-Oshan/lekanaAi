"use client";

import { useMemo, useState } from "react";

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    email: "",
    company: "",
    workflows: "",
    name: "",
    contact: "",
    role: "",
    industry: "",
    volume: "",
    agree: false,
  });
  const movingWords = useMemo(
    () => Array.from({ length: 7 }, () => "lekana"),
    []
  );

  const closeForm = () => {
    setIsFormOpen(false);
    setSubmitStatus("idle");
    setFormData({
      email: "",
      company: "",
      workflows: "",
      name: "",
      contact: "",
      role: "",
      industry: "",
      volume: "",
      agree: false,
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          company: formData.company || null,
          workflows: formData.workflows || null,
          name: formData.name || null,
          contact: formData.contact || null,
          role: formData.role || null,
          industry: formData.industry || null,
          volume: formData.volume || null,
          agree: formData.agree || null,
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        // Reset form after 2 seconds and close modal
        setTimeout(() => {
          closeForm();
        }, 2000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-lekana-grid min-h-screen text-foreground">
      <div className="relative mx-auto flex min-h-screen w-full items-center justify-center px-4 sm:px-6 lg:px-10">
        {/* Glow ring behind content */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-72 w-72 rounded-full bg-gradient-to-tr from-sky-500/25 via-indigo-500/10 to-transparent blur-3xl" />
        </div>

        {/* Background moving text - left (full screen height) */}
        <div className="pointer-events-none fixed inset-y-0 left-4 hidden items-center justify-center text-lg uppercase text-slate-200/15 sm:flex lg:left-12">
          <div className="vertical-text-pair">
            <div className="vertical-text">
              {movingWords.map((word, index) => (
                <span
                  key={`left-primary-${index}`}
                  className={`vertical-word ${
                    index % 2 === 0 ? "vertical-word-up" : "vertical-word-down"
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
            <div className="vertical-text vertical-text-inverse">
              {movingWords.map((word, index) => (
                <span
                  key={`left-secondary-${index}`}
                  className={`vertical-word vertical-word-inverse ${
                    index % 2 === 0 ? "vertical-word-down" : "vertical-word-up"
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Background moving text - right (full screen height) */}
        <div className="pointer-events-none fixed inset-y-0 right-4 hidden items-center justify-center text-lg uppercase text-slate-200/15 sm:flex lg:right-12">
          <div className="vertical-text-pair">
            <div className="vertical-text">
              {movingWords.map((word, index) => (
                <span
                  key={`right-primary-${index}`}
                  className={`vertical-word ${
                    index % 2 === 0 ? "vertical-word-up" : "vertical-word-down"
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
            <div className="vertical-text vertical-text-inverse">
              {movingWords.map((word, index) => (
                <span
                  key={`right-secondary-${index}`}
                  className={`vertical-word vertical-word-inverse ${
                    index % 2 === 0 ? "vertical-word-down" : "vertical-word-up"
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>

        <main className="relative z-10 flex w-full flex-col items-center gap-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-black/40 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-sky-100/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            Early access · Document AI workspace
          </div>

          <div className="space-y-6">
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl md:text-6xl">
              Turn paper and PDFs into{" "}
              <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-sky-300 bg-clip-text text-transparent">
                living, searchable records
              </span>
              .
            </h1>
            <p className="mx-auto max-w-xl text-balance text-sm text-slate-300/80 sm:text-base">
              Lekana is your AI layer for documents: scan PDFs and handwritten
              notes, extract key fields, auto-categorize, and sync clean data
              into the tools your business already uses.
            </p>
          </div>

          <button
            onClick={() => setIsFormOpen(true)}
            className="group relative flex h-14 w-full max-w-xs items-center justify-center overflow-hidden rounded-full border border-slate-600/60 bg-black/70 px-8 text-base font-semibold text-slate-100 shadow-[0_18px_45px_rgba(15,23,42,0.8)] transition hover:scale-[1.02] hover:border-sky-400/60 hover:text-white sm:max-w-sm"
          >
            <span className="relative z-10 tracking-[0.18em] uppercase">
              Join the waitlist
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-sky-500/10 via-transparent to-indigo-400/10 opacity-0 mix-blend-screen transition group-hover:opacity-100" />
          </button>

          <footer className="mt-6 flex flex-col items-center gap-2 text-xs text-slate-500/80 sm:flex-row sm:justify-between sm:gap-4">
            <span>
              © {new Date().getFullYear()} Lekana. All rights reserved.
            </span>
            <span className="text-slate-500/70">
              Coming soon — the simplest way to digitize, organize, and trust
              your documents.
            </span>
          </footer>
        </main>

        {isFormOpen && (
          <>
            <div
              className="fixed inset-0 z-20 bg-black/70 backdrop-blur-sm"
              onClick={closeForm}
            />
            <div className="fixed inset-0 z-30 flex items-center justify-center px-4 py-8">
              <div className="flex w-full max-w-lg flex-col rounded-2xl border border-slate-700/80 bg-black/90 shadow-[0_18px_50px_rgba(2,6,23,0.85)] backdrop-blur-lg overflow-hidden max-h-[90vh]">
                {/* Fixed Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50 bg-gradient-to-r from-slate-900/50 to-slate-800/30">
                  <h2 className="text-xl font-semibold text-slate-50">
                    Join the Lekana waitlist
                  </h2>
                  <button
                    onClick={closeForm}
                    className="rounded-full border border-slate-600/60 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-slate-300 hover:border-slate-300 hover:bg-slate-800/50 transition-colors"
                    type="button"
                  >
                    Close
                  </button>
                </div>

                {/* Scrollable Content */}
                <div
                  className="overflow-y-auto px-6 py-4"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor: "#475569 transparent",
                  }}
                >
                  <p className="text-sm text-slate-400 mb-6">
                    Drop your details and we'll send an invite when the document
                    workspace opens up.
                  </p>

                  {submitStatus === "success" ? (
                    <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-6 text-center">
                      <div className="mb-2 text-2xl">✓</div>
                      <p className="text-sm font-medium text-sky-200">
                        Thanks! We'll be in touch soon.
                      </p>
                    </div>
                  ) : (
                    <form
                      className="flex flex-col gap-4 pb-2"
                      onSubmit={handleSubmit}
                    >
                      <label className="space-y-2 text-sm font-medium text-slate-200">
                        Name
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Jane Doe"
                          disabled={isSubmitting}
                          className="w-full rounded-xl border border-slate-700/70 bg-black/60 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60 disabled:opacity-50"
                        />
                      </label>
                      <label className="space-y-2 text-sm font-medium text-slate-200">
                        Company name
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              company: e.target.value,
                            })
                          }
                          placeholder="Acme Corp"
                          disabled={isSubmitting}
                          className="w-full rounded-xl border border-slate-700/70 bg-black/60 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60 disabled:opacity-50"
                        />
                      </label>
                      <label className="space-y-2 text-sm font-medium text-slate-200">
                        Work email
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@business.com"
                          disabled={isSubmitting}
                          className="w-full rounded-xl border border-slate-700/70 bg-black/60 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60 disabled:opacity-50"
                        />
                      </label>
                      <label className="space-y-2 text-sm font-medium text-slate-200">
                        Contact
                        <input
                          type="text"
                          value={formData.contact}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              contact: e.target.value,
                            })
                          }
                          placeholder="Phone or alternate email (optional)"
                          disabled={isSubmitting}
                          className="w-full rounded-xl border border-slate-700/70 bg-black/60 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60 disabled:opacity-50"
                        />
                      </label>
                      <label className="space-y-2 text-sm font-medium text-slate-200">
                        Role
                        <input
                          type="text"
                          value={formData.role}
                          onChange={(e) =>
                            setFormData({ ...formData, role: e.target.value })
                          }
                          placeholder="Operations Manager"
                          disabled={isSubmitting}
                          className="w-full rounded-xl border border-slate-700/70 bg-black/60 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60 disabled:opacity-50"
                        />
                      </label>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="space-y-2 text-sm font-medium text-slate-200">
                          Industry
                          <select
                            value={formData.industry}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                industry: e.target.value,
                              })
                            }
                            disabled={isSubmitting}
                            className="w-full rounded-xl border border-slate-700/70 bg-black/60 px-4 py-3 text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60 disabled:opacity-50"
                          >
                            <option value="">Select industry</option>
                            <option value="Finance">Finance</option>
                            <option value="Healthcare">Healthcare</option>
                            <option value="Manufacturing">Manufacturing</option>
                            <option value="Retail">Retail</option>
                            <option value="Technology">Technology</option>
                            <option value="Education">Education</option>
                            <option value="Government">Government</option>
                            <option value="Other">Other</option>
                          </select>
                        </label>
                        <label className="space-y-2 text-sm font-medium text-slate-200">
                          Document volume
                          <select
                            value={formData.volume}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                volume: e.target.value,
                              })
                            }
                            disabled={isSubmitting}
                            className="w-full rounded-xl border border-slate-700/70 bg-black/60 px-4 py-3 text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60 disabled:opacity-50"
                          >
                            <option value="">Select range (per month)</option>
                            <option value="<100">Less than 100</option>
                            <option value="100-500">100 – 500</option>
                            <option value="500-2000">500 – 2,000</option>
                            <option value="2000-10000">2,000 – 10,000</option>
                            <option value=">10000">10,000+</option>
                          </select>
                        </label>
                      </div>
                      <label className="space-y-2 text-sm font-medium text-slate-200">
                        What documents/workflows do you want automated?
                        <textarea
                          rows={4}
                          value={formData.workflows}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              workflows: e.target.value,
                            })
                          }
                          placeholder="E.g., invoice extraction, purchase orders, claim forms, onboarding paperwork..."
                          disabled={isSubmitting}
                          className="w-full rounded-xl border border-slate-700/70 bg-black/60 px-4 py-3 text-sm text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60 disabled:opacity-50"
                        />
                      </label>
                      <label className="flex items-start gap-3 text-xs text-slate-300">
                        <input
                          type="checkbox"
                          required
                          checked={formData.agree}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              agree: e.target.checked,
                            })
                          }
                          disabled={isSubmitting}
                          className="mt-1 h-4 w-4 rounded border-slate-600 bg-black/60 accent-sky-500"
                        />
                        <span>
                          I agree to be contacted about Lekana and related
                          updates.
                        </span>
                      </label>
                      {submitStatus === "error" && (
                        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center">
                          <p className="text-xs text-red-300">
                            Something went wrong. Please try again.
                          </p>
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="mt-2 h-12 rounded-full bg-gradient-to-r from-sky-500 via-sky-400 to-indigo-400 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950 shadow-lg shadow-sky-500/30 transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? "Submitting..." : "Share interest"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
