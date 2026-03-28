import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    content: "Pulse has transformed how our team works. We've cut our project delivery time in half since we started using it.",
    author: "Sarah Chen",
    role: "CTO at TechFlow",
    initials: "SC",
  },
  {
    content: "The analytics features are incredible. We finally have visibility into our entire workflow and can make data-driven decisions.",
    author: "Marcus Johnson",
    role: "Product Lead at Startup Inc",
    initials: "MJ",
  },
  {
    content: "Best decision we made this year. The onboarding was smooth and the support team is incredibly responsive.",
    author: "Emily Rodriguez",
    role: "Engineering Manager at Scale",
    initials: "ER",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="border-y border-border/40 bg-secondary/20 px-6 py-20 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Testimonials</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Loved by teams everywhere
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            See what our customers have to say about their experience with Pulse.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="rounded-xl border border-border/60 bg-card/50 p-6"
            >
              <p className="text-sm leading-relaxed text-muted-foreground">
                "{testimonial.content}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
