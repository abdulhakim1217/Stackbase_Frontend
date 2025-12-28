"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Database, Lock, HardDrive, Zap, Check, ArrowRight, Code2, Terminal } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("javascript")

  const codeExamples = {
    javascript: `import { createClient } from '@basestack/client'

const basestack = createClient({
  projectId: 'your-project-id',
  apiKey: process.env.BASESTACK_KEY
})

// Query your database
const { data, error } = await basestack
  .from('users')
  .select('*')
  .eq('status', 'active')`,
    python: `from basestack import Client

basestack = Client(
    project_id='your-project-id',
    api_key=os.environ['BASESTACK_KEY']
)

# Query your database
data = basestack.table('users') \\
    .select('*') \\
    .eq('status', 'active') \\
    .execute()`,
    curl: `curl -X GET 'https://api.basestack.io/v2/users' \\
  -H 'Authorization: Bearer YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "filters": {
      "status": "active"
    }
  }'`,
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-[#09090B]/80 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Database className="h-6 w-6 text-cyan-500" />
            <span className="text-xl font-bold">BASESTACK</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-zinc-300 hover:text-white">
              Sign In
            </Button>
            <Button className="bg-cyan-500 text-black hover:bg-cyan-400">Start Building</Button>
          </div>
        </div>
      </nav>

      {/* Grid Background Pattern */}
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
              <Zap className="h-4 w-4" />
              v2.0 — Now with Edge Functions
            </div>
            <h1 className="mb-6 text-balance text-6xl font-bold tracking-tight">
              Ship faster with managed{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                infrastructure
              </span>
            </h1>
            <p className="mb-12 text-balance text-xl text-zinc-400">
              PostgreSQL database, authentication, file storage, and edge functions. All the backend tools you need,
              without the complexity.
            </p>

            {/* Interactive Code Block */}
            <div className="mb-8 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl">
              <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-6 py-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-zinc-500" />
                  <span className="text-sm text-zinc-400">Quick Start</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab("javascript")}
                    className={`rounded px-3 py-1 text-sm transition-colors ${
                      activeTab === "javascript" ? "bg-cyan-500/20 text-cyan-400" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    JavaScript
                  </button>
                  <button
                    onClick={() => setActiveTab("python")}
                    className={`rounded px-3 py-1 text-sm transition-colors ${
                      activeTab === "python" ? "bg-cyan-500/20 text-cyan-400" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    Python
                  </button>
                  <button
                    onClick={() => setActiveTab("curl")}
                    className={`rounded px-3 py-1 text-sm transition-colors ${
                      activeTab === "curl" ? "bg-cyan-500/20 text-cyan-400" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    cURL
                  </button>
                </div>
              </div>
              <pre className="overflow-x-auto p-6 text-left text-sm">
                <code className="font-mono text-zinc-300">{codeExamples[activeTab as keyof typeof codeExamples]}</code>
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="bg-cyan-500 text-black hover:bg-cyan-400">
                Start for Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-zinc-700 text-white hover:bg-zinc-800 bg-transparent"
              >
                <Code2 className="mr-2 h-4 w-4" />
                Read Docs
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">Everything you need to build</h2>
            <p className="text-xl text-zinc-400">Production-ready backend infrastructure in minutes</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* PostgreSQL Database */}
            <Card className="border-zinc-800 bg-zinc-950 p-8 transition-all hover:border-cyan-500/50">
              <div className="mb-4 inline-flex rounded-lg bg-cyan-500/10 p-3">
                <Database className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">PostgreSQL Database</h3>
              <p className="mb-6 text-zinc-400">
                Fully managed Postgres with automatic backups, point-in-time recovery, and real-time subscriptions.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Row Level Security (RLS)
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Real-time data sync
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Auto-scaling connections
                </li>
              </ul>
            </Card>

            {/* Authentication */}
            <Card className="border-zinc-800 bg-zinc-950 p-8 transition-all hover:border-cyan-500/50">
              <div className="mb-4 inline-flex rounded-lg bg-cyan-500/10 p-3">
                <Lock className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">Authentication</h3>
              <p className="mb-6 text-zinc-400">
                Drop-in authentication with email, OAuth, magic links, and multi-factor authentication.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  OAuth providers (Google, GitHub, etc.)
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Email & SMS authentication
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Multi-factor authentication
                </li>
              </ul>
            </Card>

            {/* File Storage */}
            <Card className="border-zinc-800 bg-zinc-950 p-8 transition-all hover:border-cyan-500/50">
              <div className="mb-4 inline-flex rounded-lg bg-cyan-500/10 p-3">
                <HardDrive className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">File Storage</h3>
              <p className="mb-6 text-zinc-400">
                S3-compatible object storage with automatic CDN distribution and image transformations.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Global CDN delivery
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Image transformations
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Resumable uploads
                </li>
              </ul>
            </Card>

            {/* Edge Functions */}
            <Card className="border-zinc-800 bg-zinc-950 p-8 transition-all hover:border-cyan-500/50">
              <div className="mb-4 inline-flex rounded-lg bg-cyan-500/10 p-3">
                <Zap className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="mb-2 text-2xl font-bold text-white">Edge Functions</h3>
              <p className="mb-6 text-zinc-400">
                Deploy serverless functions globally with sub-50ms cold starts. TypeScript and Deno runtime.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Sub-50ms cold starts
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  TypeScript support
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check className="h-4 w-4 text-cyan-500" />
                  Automatic scaling
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">Simple, transparent pricing</h2>
            <p className="text-xl text-zinc-400">Start free, scale as you grow</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Free Tier */}
            <Card className="border-zinc-800 bg-zinc-950 p-8">
              <div className="mb-6">
                <h3 className="mb-2 text-2xl font-bold text-white">Free</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-zinc-400">/month</span>
                </div>
                <p className="text-sm text-zinc-400">Perfect for side projects</p>
              </div>
              <Button className="mb-6 w-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800">Get Started</Button>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">500 MB database</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">1 GB file storage</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">50,000 monthly active users</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">100,000 edge function invocations</span>
                </li>
              </ul>
            </Card>

            {/* Pro Tier */}
            <Card className="relative border-cyan-500 bg-zinc-950 p-8">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan-500 px-3 py-1 text-xs font-semibold text-black">
                POPULAR
              </div>
              <div className="mb-6">
                <h3 className="mb-2 text-2xl font-bold text-white">Pro</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold">$25</span>
                  <span className="text-zinc-400">/month</span>
                </div>
                <p className="text-sm text-zinc-400">For production apps</p>
              </div>
              <Button className="mb-6 w-full bg-cyan-500 text-black hover:bg-cyan-400">Start 14-day trial</Button>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">8 GB database</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">100 GB file storage</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">100,000 monthly active users</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">2 million edge function invocations</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">Email support</span>
                </li>
              </ul>
            </Card>

            {/* Enterprise Tier */}
            <Card className="border-zinc-800 bg-zinc-950 p-8">
              <div className="mb-6">
                <h3 className="mb-2 text-2xl font-bold text-white">Enterprise</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold">Custom</span>
                </div>
                <p className="text-sm text-zinc-400">For large-scale applications</p>
              </div>
              <Button className="mb-6 w-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800">Contact Sales</Button>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">Unlimited database</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">Unlimited file storage</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">Unlimited monthly active users</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">Unlimited edge function invocations</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">24/7 priority support</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500" />
                  <span className="text-zinc-300">Custom SLA</span>
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 py-20">
          <Card className="border-cyan-500/20 bg-gradient-to-br from-cyan-950/50 to-zinc-950 p-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">Ready to ship faster?</h2>
            <p className="mb-8 text-xl text-zinc-400">Join thousands of developers building with BASESTACK</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="bg-cyan-500 text-black hover:bg-cyan-400">
                Start Building Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-zinc-700 text-white hover:bg-zinc-800 bg-transparent"
              >
                Schedule Demo
              </Button>
            </div>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-zinc-800 py-12">
          <div className="container mx-auto px-6">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-cyan-500" />
                <span className="font-bold">BASESTACK</span>
              </div>
              <p className="text-sm text-zinc-500">© 2025 BASESTACK. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
