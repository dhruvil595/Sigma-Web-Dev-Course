import { BarChart3, Shield, Zap, Users, Globe, Layers } from "lucide-react"

const features = [
  {
    name: "Real-time Analytics",
    description: "Track your metrics in real-time with powerful dashboards and visualizations.",
    icon: BarChart3,
  },
  {
    name: "Lightning Fast",
    description: "Built for speed with sub-second load times and instant updates across your team.",
    icon: Zap,
  },
  {
    name: "Team Collaboration",
    description: "Work together seamlessly with built-in comments, mentions, and notifications.",
    icon: Users,
  },
  {
    name: "Enterprise Security",
    description: "Bank-grade encryption and security certifications to keep your data safe.",
    icon: Shield,
  },
  {
    name: "Global CDN",
    description: "Lightning-fast access worldwide with our distributed infrastructure.",
    icon: Globe,
  },
  {
    name: "Integrations",
    description: "Connect with 100+ tools you already use, from Slack to GitHub.",
    icon: Layers,
  },
]

export function Features() {
  return (
    <section id="features" className="px-6 py-20 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Features</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to scale
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Powerful features to help your team work smarter, not harder.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="group relative rounded-xl border border-border/60 bg-card/50 p-6 transition-all hover:border-primary/40 hover:bg-card"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {feature.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
