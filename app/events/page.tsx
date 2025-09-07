import Navigation from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function EventsPage() {
  const events = [
    {
      title: "Math Olympiad Award Ceremony",
      description: "Celebrating our students' achievements with certificate presentations",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7b6416c2-6810-4019-9961-143109e12f2e.JPG-WJCTnZm5vYle6UFd3uP0FTqx3saa5c.jpeg",
      alt: "Student receiving certificate at award ceremony",
    },
    {
      title: "Group Learning Session",
      description: "Students and instructors working together in our outdoor learning environment",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/05f50b79-11e6-4fab-af11-569ef406dd66.JPG-xyzWb8kEZXIusR0kB5b2S8qE263USi.jpeg",
      alt: "Group of students and instructors outdoors",
    },
    {
      title: "Community Math Event",
      description: "Large gathering of math enthusiasts and families at our community event",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/e2219faf-a5d0-45a8-b7fa-0989ece49bf6.JPG-QIESr0lrUmP1nQqH0MCCRqGgIHiWzq.jpeg",
      alt: "Large group of students and adults at outdoor event",
    },
    {
      title: "Certificate Recognition Ceremony",
      description: "Students proudly displaying their math olympiad certificates",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9792bdd6-595a-4cfa-aaaa-5d5d243774bb.JPG-0zU73vomR1QX3o9db5YcvxH6kQMq5O.jpeg",
      alt: "Students holding certificates with instructor",
    },
    {
      title: "Annual Math Olympiad Celebration",
      description: "Our biggest celebration of the year with all participants and families",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5f32fb2d-3feb-416f-bbc1-6bc7d4ef4431.JPG-qrYtSK0BH8rHjYZnaLztms5Y4t6piN.jpeg",
      alt: "Large group photo of all participants with certificates",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Events</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Celebrating mathematical excellence through community events, award ceremonies, and learning gatherings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative w-full h-64 overflow-hidden rounded-t-lg">
                  <Image
                    src={event.image || "/placeholder.svg"}
                    alt={event.alt}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-2">{event.title}</h3>
                  <p className="text-muted-foreground">{event.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <footer className="bg-muted py-12 px-4 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">© 2021 Math Olympian Society. Empowering mathematical excellence.</p>
        </div>
      </footer>
    </div>
  )
}
