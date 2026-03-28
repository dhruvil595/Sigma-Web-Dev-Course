import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-20 lg:px-8 lg:pt-40 lg:pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] bg-primary/20 blur-[120px] rounded-full" />
      </div>
      
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Now with AI-powered analytics</span>
          </div>
        </div>
        
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Build products{" "}
          <span className="text-primary">faster</span> than ever
        </h1>
        
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
          Pulse is the all-in-one platform that helps teams ship better products. 
          Track progress, collaborate seamlessly, and deliver results.
        </p>
        
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/signup">
            <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              Start for free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="#features">
            <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary">
              See how it works
            </Button>
          </Link>
        </div>
        
        <p className="mt-4 text-sm text-muted-foreground">
          No credit card required. Free for up to 5 team members.
        </p>
      </div>
      
      {/* Dashboard preview */}
      <div className="mx-auto mt-16 max-w-5xl">
        <div className="rounded-xl border border-border/60 bg-card/50 p-2 shadow-2xl backdrop-blur">
          <div className="rounded-lg bg-secondary/30 p-4">
            <div className="flex items-center gap-2 border-b border-border/40 pb-4">
              <div className="h-3 w-3 rounded-full bg-destructive/60" />
              <div className="h-3 w-3 rounded-full bg-chart-4/60" />
              <div className="h-3 w-3 rounded-full bg-chart-3/60" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="rounded-lg bg-card p-4">
                <div className="h-2 w-16 rounded bg-muted" />
                <div className="mt-2 h-8 w-24 rounded bg-primary/30" />
              </div>
              <div className="rounded-lg bg-card p-4">
                <div className="h-2 w-16 rounded bg-muted" />
                <div className="mt-2 h-8 w-24 rounded bg-accent/30" />
              </div>
              <div className="rounded-lg bg-card p-4">
                <div className="h-2 w-16 rounded bg-muted" />
                <div className="mt-2 h-8 w-24 rounded bg-chart-3/30" />
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-card p-4">
              <div className="h-32 w-full rounded bg-gradient-to-r from-primary/20 via-accent/20 to-chart-3/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
