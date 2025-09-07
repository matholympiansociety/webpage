"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import SearchFilter from "@/components/search-filter"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, Globe, BookOpen, Video } from "lucide-react"

export default function ResourcesPage() {
  const allResources = {
    practiceWebsites: [
      {
        title: "Sample Elementary Test from MOEMS Website",
        link: "https://moems.org/wp-content/uploads/2021/10/SampleE.pdf",
        category: "practice",
      },
      {
        title: "Mathematical Olympiads with solutions from Harmony Math Competition",
        link: "https://harmonyelpasomath.weebly.com/uploads/6/1/8/8/61886907/m.o.e.m.s_practice_packet__2012-2013.pdf",
        category: "practice",
      },
    ],
    books: [
      {
        title: "Math Olympiad Contest Problems for Elementary and Middle Schools",
        link: "https://www.amazon.com/Olympiad-Contest-Problems-Elementary-Schools/dp/0962666211/ref=sr_1_3?crid=97XQGYYO1XJ&dib=eyJ2IjoiMSJ9.G27XAlYmkhEUxFd70AY2vtYc8Hg-Cau1VmkEpIKu2YTBgzDDdwYz_EK-T5edr-oATa39K7lr6VBnpi16E4dV943fs8Eh8AyvWKrL8LeHvRHzCADwUMZeV2R5RkEOUWUzgRU3K4ZM-GNZ7GIFgjPirXnp8ctlpBrUgRqik_aTyB31AmyYRcZhZBuMlUGMkMUbqfCJ5N2IXst5WggKG2QXZUf5HyDya0v-2QQE3Otiwy8.nYH64nufAmR6w3UmiEioO-8OQG5o0SBBOczfo_Up8tA&dib_tag=se&keywords=math+olympiad+books+elementary&qid=1713836682&sprefix=math+olympiad+books+elementary%2Caps%2C127&sr=8-3",
        category: "book",
      },
      {
        title: "Olympiad Books from MOEMS",
        link: "https://moems.org/product-category/olympiad-books/",
        category: "book",
      },
      {
        title: "Preparation Guide for Math Competitions - Elementary and Middle School",
        link: "https://www.amazon.com/PREPARATION-COMPETITIONS-ELEMENTARY-MIDDLE-SCHOOL/dp/B0CPXM13DZ/ref=sr_1_5?crid=97XQGYYO1XJ&dib=eyJ2IjoiMSJ9.G27XAlYmkhEUxFd70AY2vtYc8Hg-Cau1VmkEpIKu2YTBgzDDdwYz_EK-T5edr-oA13ak4y3cjFzzQw83MM3XiXAXHRmuyCjm2DXT6wAY-ZKo5oNX4n9bCOo1oa5B7_s7ngsfG6xOlOKbrD65b7Hcfnnp8ctlpBrUgRqik_aTyB2SsrZEAiw04uTFKGm_LSlRt9do3vWtCbKpd8QqEs9T2xj7XT7CkHXLcKYsBSJkg1U.JhYg-kvM9dP3u1W8FalVY27fyHtab5Z9TdJJbE2w72A&dib_tag=se&keywords=math+olympiad+books+elementary&qid=1713926688&sprefix=math+olympiad+books+elementary%2Caps%2C127&sr=8-5",
        category: "book",
      },
    ],
    videos: [
      {
        title: "Math Olympiad Playlist by Math Minds",
        link: "https://www.youtube.com/watch?v=1sRul6LaloA&list=PLQG1LDIiB85gGzcpH00P_riNifgU_ZOQW",
        category: "video",
      },
      {
        title: "Math Olympiad Lecture Series by Chen Hongming",
        link: "https://www.youtube.com/watch?v=hEN6_v6gSEo&list=PLUE2inXTp_T90ZhISd9bm0tAU3OTh43v9",
        category: "video",
      },
    ],
  }

  const [filteredResources, setFilteredResources] = useState(allResources)

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredResources(allResources)
      return
    }

    const filterItems = (items: any[]) => items.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))

    setFilteredResources({
      practiceWebsites: filterItems(allResources.practiceWebsites),
      books: filterItems(allResources.books),
      videos: filterItems(allResources.videos),
    })
  }

  const handleClear = () => {
    setFilteredResources(allResources)
  }

  const totalResults =
    filteredResources.practiceWebsites.length + filteredResources.books.length + filteredResources.videos.length
  const totalResources = allResources.practiceWebsites.length + allResources.books.length + allResources.videos.length

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Resources</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive collection of practice resources to enrich your mathematical understanding and competition
            preparation.
          </p>
        </div>

        <SearchFilter
          placeholder="Search resources by title or topic..."
          onSearch={handleSearch}
          onClear={handleClear}
        />

        <div className="text-center mb-8">
          <p className="text-muted-foreground">
            Showing {totalResults} of {totalResources} resources
          </p>
        </div>

        {totalResults === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No resources found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Practice Websites */}
            {filteredResources.practiceWebsites.length > 0 && (
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Tournament Practice Websites</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredResources.practiceWebsites.map((website, index) => (
                      <div
                        key={index}
                        className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                      >
                        <a
                          href={website.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-primary hover:text-primary/80 transition-colors text-balance flex items-center gap-2 group"
                        >
                          {website.title}
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Books */}
            {filteredResources.books.length > 0 && (
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Books to Purchase</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredResources.books.map((book, index) => (
                      <div
                        key={index}
                        className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                      >
                        <a
                          href={book.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-primary hover:text-primary/80 transition-colors text-balance flex items-center gap-2 group"
                        >
                          {book.title}
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* YouTube Videos */}
            {filteredResources.videos.length > 0 && (
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Video className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>YouTube Videos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredResources.videos.map((video, index) => (
                      <div
                        key={index}
                        className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                      >
                        <a
                          href={video.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-primary hover:text-primary/80 transition-colors text-balance flex items-center gap-2 group"
                        >
                          {video.title}
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>

      <footer className="bg-muted py-12 px-4 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">© 2021 Math Olympian Society. Empowering mathematical excellence.</p>
        </div>
      </footer>
    </div>
  )
}
