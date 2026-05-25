export const blogData = [
  {
    id: 1,
    title: "Mastering Production FastAPI: Best Practices",
    excerpt: "FastAPI is fast, but building reliable production services requires careful attention to dependency injection, error handling, database connection pooling, and structured logging.",
    content: "When starting with FastAPI, it's easy to build quick endpoints. However, running it in a production environment (like Google Cloud Run) introduces scaling challenges. In this post, we cover: (1) Setting up SQLAlchemy 2.0 async connection pooling, (2) Structuring modular routes using APIRouter, (3) Implementing custom middleware for request tracing and latency logging, and (4) Proper dockerization with multi-stage builds and Gunicorn/Uvicorn worker configuration.",
    date: "May 15, 2026",
    readTime: "8 min read",
    tags: ["FastAPI", "Python", "Web Architecture"]
  },
  {
    id: 2,
    title: "Designing Resilient Distributed Locks with Redis",
    excerpt: "Concurrency bugs are notoriously hard to debug. Learn how to implement robust distributed locking in a microservices environment using the Redlock algorithm and Redis.",
    content: "In distributed systems, executing critical sections requires coordinating state across nodes. We discuss how single-node Redis locks can fail during failovers and why the Redlock algorithm is required for high reliability. We'll write a step-by-step lock manager in Python and Go, handling lock expiration, auto-renewal (watchdog pattern), and handling race conditions during lock releases.",
    date: "April 28, 2026",
    readTime: "12 min read",
    tags: ["Redis", "Distributed Systems", "Backend"]
  },
  {
    id: 3,
    title: "Vite + Tailwind CSS v4: The New Era of Styling",
    excerpt: "Tailwind CSS v4 is here, bringing massive speedups and a native CSS-first configuration. Discover how to configure and migrate your frontend projects.",
    content: "Tailwind CSS v4 represents a complete architectural rewrite. By shifting configuration from a JavaScript file (`tailwind.config.js`) directly into CSS (`index.css`) using native `@theme` directives, build performance has improved tenfold. We walk through setting up Tailwind v4 with `@tailwindcss/vite`, configuring custom color tokens, setting up responsive variants, and utilizing the new default styles.",
    date: "March 10, 2026",
    readTime: "6 min read",
    tags: ["Tailwind CSS", "Vite", "React"]
  }
];
