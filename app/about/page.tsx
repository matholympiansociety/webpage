import Navigation from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Samvrita Karthik",
      role: "Founder and President",
      image: "/samvritaK.jpg",
    },
    {
      name: "Tarun Rajesh",
      role: "Vice President",
      image: "/tarun.png",
    },
    {
      name: "Vivaan Hundigam",
      role: "Marketing Manager",
      image: "/vivaan.jpeg",
    },
    {
      name: "Aksharaa Chockalingam",
      role: "Secretary",
      image: "/aksharaa.png",
    },
  ]

  const advisoryBoard = [
    {
      name: "Harpita Pandian",
      role: "Co-founder of classminds.com, YiTalks.org, Astrologic.ai Ambassador ExNora International and Australian Spelling Bee Champion",
      image: "/harpita.png",
    },
    {
      name: "Harpith Pandian",
      role: "Co-founder of classminds.com, YiTalks.org, Astrologic.ai Ambassador ExNora International and Australian Spelling Bee Champion",
      image: "/harpith.png",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the dedicated team behind Math Olympian Society, committed to fostering mathematical excellence and
            inspiring the next generation of problem solvers.
          </p>
        </div>

        {/* Leadership Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="relative w-48 h-64 mx-auto mb-4 rounded-lg overflow-hidden">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">{member.name}</h3>
                  <p className="text-muted-foreground font-medium">{member.role}</p>
                  <p className="text-sm text-muted-foreground mt-1">Math Olympian Society</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">Advisory Board</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {advisoryBoard.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="relative w-48 h-64 mx-auto mb-4 rounded-lg overflow-hidden">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">{member.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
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
