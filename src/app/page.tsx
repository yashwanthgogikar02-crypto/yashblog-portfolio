"use client";

import { useState, useEffect } from "react";
import { LuGithub, LuLinkedIn, LuMail } from "react-icons/lu";
import { FaMoon, FaSun } from "react-icons/fa";

export default function HomePage() {
  const [theme, setTheme] = useState("dark");
  const [name, setName] = useState("Yashwanth Gogikar");
  const [role, setRole] = useState("Tech Student | AI/ML Enthusiast");
  const [typingIndex, setTypingIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  // Sample blog posts
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Transformer Architectures: From Attention to GPT",
      date: "November 2026",
      reads: "1.2k reads",
      excerpt: "Dive deep into the mechanism behind modern LLMs and how attention mechanisms revolutionized natural language processing.",
    },
    {
      id: 2,
      title: "CNN vs Vision Transformers for Image Classification",
      date: "October 2026",
      reads: "842 reads",
      excerpt: "Comparing classical convolutional networks with the newer transformer-based approaches for computer vision tasks.",
    },
    {
      id: 3,
      title: "Getting Started with PyTorch: Tensors and Automatic Differentiation",
      date: "September 2026",
      reads: "673 reads",
      excerpt: "A practical guide to the fundamentals of PyTorch for building your first neural networks.",
    },
  ];

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.classList.toggle("light", storedTheme === "light");
      document.documentElement.classList.toggle("dark", storedTheme === "dark");
    } else if (systemPrefersDark) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.add("light");
    }
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
    localStorage.setItem("theme", theme === "dark" ? "light" : "dark");
    document.documentElement.classList.toggle("light", theme === "dark");
    document.documentElement.classList.toggle("dark", theme === "dark");
  };

  // Typing effect sentences
  const sentences = [
    "Tech Student",
    "AI/ML Enthusiast",
    "NLP Explorer",
    "Future Builder",
  ];

  const handleTyping = () => {
    if (isTyping) {
      setTypingIndex(typingIndex + 1);
      if (typingIndex >= sentences.length - 1) {
        setIsTyping(false);
      }
    } else {
      setTypingIndex(typingIndex - 1);
      if (typingIndex <= 0) {
        setIsTyping(true);
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(handleTyping, 2000);
    return () => clearInterval(timer);
  }, [isTyping, typingIndex]);

  const colors = {
    dark: {
      bg: "#0a0a0f",
      card: "#12121a",
      border: "#1e1e2a",
      text: "#e8e8f0",
      muted: "#6b6b80",
      accent: "#00d4aa",
    },
    light: {
      bg: "#f8f9fa",
      card: "#ffffff",
      border: "#e2e8f0",
      text: "#1e293b",
      muted: "#64748b",
      accent: "#059669",
    }
  }[theme];

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-body antialiased">
      {/* Noise background */
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden bg-[var(--bg)]"
        style={{ backgroundImage: 'url("data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22noise%22%3E%3C%2Fdefs%3E%3C%2Fsvg%3E")' }}
      >
        <div className="absolute inset-0"
          style={{
            backgroundImage: 'filter: url("data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22128%22%20height%3D%22128%22%20viewBox%3D%220%200%22%20xmlns%3Ahttp%3A//www.w3.org/2000/svg%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22noise%22%3E%3C%2Fdefs%3E%3C%2Fsvg%3E') },
            animation: "float 20s ease-in-out infinite"
        ></div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 to-transparent" />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 relative z-10">

        {/* Hero Section */}
        <header className="text-center mb-12 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 mb-6 float">
            <div className="w-8 h-8 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30 flex items-center justify-center">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight">
              {name.split(" ")[0]}
            </h1>
          </div>

          <p className="text-lg md:text-xl text-[var(--muted)] max-w-xl mx-auto mt-4">
            {role}
          </p>

          {/* Typing animation */}
          <div className="mt-6 text-center">
            <span className="text-[var(--muted)]">
              Currently exploring <span className="relative inline-block">{sentences[typingIndex]}</span>
            </span>
            <span className="typing-cursor text-[var(--accent)] opacity-50">|</span>
          </div>

          {/* Theme switcher */}
          <div className="mt-8 inline-flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="rounded-full bg-card border border-border px-4 py-2 text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent/30"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.9 14.4A12.29 12.29 0 0 1 12 20.94 12.3 12.3 0 0 0 2.1 14.4a12.3 12.3 0 0 1 18.73-1.1zM12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L15.09 8.26L22 9.27L18.18 15.45L12 21L5.82 15.45L2 9.27L9.09 8.26L12 2z"/>
                </svg>
              )}
            </button>
            <span className="text-xs text-[var(--muted)]">
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </span>
          </div>
        </header>

        {/* Stats Section */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 reveal-on-scroll" style="animation-delay: 200ms">
          {["AI", "ML", "Code"].map((label, i) => (
            <div
              key={label}
              className={`glass-card p-6 text-center border border-border`}
            >
              <div className="text-4xl font-display font-bold text-accent mb-2" style={{ counterReset: `stat-${i}` }}>
                {Math.floor(Math.random() * 5000) + 1000}
              </div>
              <p className="text-[var(--muted)] text-sm">{label} Skills</p>
            </div>
          ))}
        </section>

        {/* Blog Posts Section */}
        <section className="mb-12 reveal-on-scroll" style="animation-delay: 400ms">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-display font-bold mb-4">Recent Blog Posts</h2>
            <p className="text-[var(--muted)]">Exploring AI and Machine Learning concepts</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className={`glass-card p-6 hover:border-accent/30 transition-all duration-300 group`}
              >
                <div className="flex flex-col h-100">
                  <h3 className="text-xl font-display font-semibold mb-2">{post.title}</h3>
                  <p className="text-[var(--muted)] text-sm flex-1 line-clamp-2">{post.excerpt}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                      <span>{post.date}</span>
                      <span>{post.reads}</span>
                    </div>
                    <a
                      href="#"
                      className="text-[var(--accent)] hover:underline hover:text-[var(--accent)]/90 transition-colors"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-12 reveal-on-scroll" style="animation-delay: 600ms">
          <h2 className="text-3xl font-display font-bold mb-8 text-center">Technical Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card p-4 text-center">
              <div className="text-2xl font-bold text-accent">Python</div>
              <div className="h-2 bg-border rounded-full mt-3">
                <div className="h-full rounded-full bg-accent" style={{ width: "85%" }}></div>
              </div>
            </div>
            <div className="glass-card p-4 text-center">
              <div className="text-2xl font-bold text-accent">JavaScript</div>
              <div className="h-2 bg-border rounded-full mt-3">
                <div className="h-full rounded-full bg-accent" style={{ width: "75%" }}></div>
              </div>
            </div>
            <div className="glass-card p-4 text-center">
              <div className="text-2xl font-bold text-accent">PyTorch</div>
              <div className="h-2 bg-border rounded-full mt-3">
                <div className="h-full rounded-full bg-accent" style={{ width: "70%" }}></div>
              </div>
            </div>
            <div className="glass-card p-4 text-center">
              <div className="text-2xl font-bold text-accent">TensorFlow</div>
              <div className="h-2 bg-border rounded-full mt-3">
                <div className="h-full rounded-full bg-accent" style={{ width: "65%" }}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="reveal-on-scroll" style="animation-delay: 800ms">
          <div className="max-w-md mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-6">Get in Touch</h2>

            <form className="glass-card p-8 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <div className="mb-4">
                <label
                  className="block text-sm text-[var(--muted)] mb-2"
                  htmlFor="name"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/30"
                  placeholder="Yashwanth Gogikar"
                />
              </div>

              <div className="mb-4">
                <label
                  className="block text-sm text-[var(--muted)] mb-2"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/30"
                  placeholder="yashwanthgogikar02@gmail.com"
                />
              </div>

              <div className="mb-6">
                <label
                  className="block text-sm text-[var(--muted)] mb-2"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none"
                  placeholder="I'd love to connect! Discuss NLP projects, AI ideas, or just say hi...">
                </textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-8 bg-accent text-dark font-display font-medium rounded-xl hover:bg-accent/90 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50"
              >
                Send Message →
              </button>
            </form>

            <div className="mt-8 flex gap-6 justify-center">
              <a
                href="https://github.com/yashwanthgogikar02-crypto"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 rounded-xl hover:border-accent/30 transition-all duration-300 flex items-center justify-center"
              >
                <LuGithub className="w-5 h-5 text-[var(--accent)] mr-3" />
                <span className="text-sm">GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/yashwanth-gogikar/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 rounded-xl hover:border-accent/30 transition-all duration-300 flex items-center justify-center"
              >
                <LuLinkedIn className="w-5 h-5 text-[var(--accent)] mr-3" />
                <span className="text-sm">LinkedIn</span>
              </a>

              <a
                href="mailto:yashwanthgogikar02@gmail.com"
                className="glass-card p-4 rounded-xl hover:border-accent/30 transition-all duration-300 flex items-center justify-center"
              >
                <Mail className="w-5 h-5 text-[var(--accent)] mr-3" />
                <span className="text-sm">Email</span>
              </a>
            </div>
          </div>
        </section>

      </div>

      {/* Scroll indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--muted)]">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-4 h-12 border-2 border-border rounded-full relative">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full animate-bounce"
            style={{ animationDelay: '0.5s' }}
          ></div>
        </div>
      </div>
    </main>
  );
}