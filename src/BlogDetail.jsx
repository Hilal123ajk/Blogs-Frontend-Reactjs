"use client"
import { useParams, Link } from "react-router-dom"
import { useState } from "react"
import { useEffect } from "react"
import Header from "./Header"
import { Calendar, Clock, ArrowRight } from "lucide-react"

export default function BlogDetail() {
  const { slug } = useParams()

  const [blogDetail, setBlogDetail] = useState([])
  const [relatedBlogs, setRelatedBlogs] = useState([])

  const getBlogDetail = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/blogs/${slug}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      const data = await response.json()
      setBlogDetail(data.blog)
      setRelatedBlogs(data.relatedBlogs)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getBlogDetail()
    window.scrollTo(0, 0)
  }, [slug])

  // Function to format content into paragraphs and headings
  const formatContent = (content) => {
    if (!content) return []

    // Split content into sentences and group them
    const sentences = content.split(". ").filter((sentence) => sentence.trim().length > 0)
    const formatted = []

    // Add introduction
    if (sentences.length > 0) {
      formatted.push({
        type: "intro",
        content: sentences[0] + (sentences[0].endsWith(".") ? "" : "."),
      })
    }

    // Add main content sections
    const remainingSentences = sentences.slice(1)
    const sectionsCount = Math.min(3, Math.ceil(remainingSentences.length / 3))

    for (let i = 0; i < sectionsCount; i++) {
      const startIndex = i * Math.ceil(remainingSentences.length / sectionsCount)
      const endIndex = (i + 1) * Math.ceil(remainingSentences.length / sectionsCount)
      const sectionSentences = remainingSentences.slice(startIndex, endIndex)

      if (sectionSentences.length > 0) {
        formatted.push({
          type: "section",
          heading: `Key Insight ${i + 1}`,
          content:
            sectionSentences.join(". ") + (sectionSentences[sectionSentences.length - 1].endsWith(".") ? "" : "."),
        })
      }
    }

    return formatted
  }

  const formattedContent = formatContent(blogDetail.content)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Header />

      {/* Main Content Container - Better Vertical Alignment */}
      <div className="w-4/5 mx-auto px-6 py-12">
        {/* Article Header */}
        <div className=" mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">{blogDetail.title}</h1>

          <div className="flex items-center space-x-6 text-gray-600 mb-12">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-500" />
              <span>January 15, 2024</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-gray-500" />
              <span>5 min read</span>
            </div>
          </div>
        </div>

        {/* Featured Image - Centered and Well Spaced */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={blogDetail.image || "/placeholder.svg"}
              alt={blogDetail.title}
              className="w-full h-[400px] md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>

        {/* Article Content - Formatted and Attractive */}
        <article className="prose prose-lg prose-blue max-w-none">
          {formattedContent.map((section, index) => (
            <div key={index} className="mb-10">
              {section.type === "intro" ? (
                <div className="mb-12">
                  <p className="text-xl md:text-2xl leading-relaxed text-gray-700 font-light">{section.content}</p>
                </div>
              ) : (
                <div className="mb-10">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-4">
                    {section.heading}
                  </h2>
                  <p className="text-lg leading-relaxed text-gray-700 mb-6">{section.content}</p>
                </div>
              )}
            </div>
          ))}

          {/* Conclusion Section */}
          <div className="mt-16 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusion</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              This article provides valuable insights that can help you stay ahead in today's rapidly evolving
              landscape. Understanding these concepts will enable you to make more informed decisions and achieve better
              results in your endeavors.
            </p>
          </div>
        </article>
      </div>

      {/* Related Articles */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Related Articles</h2>

          {relatedBlogs.length === 0 ? (
            <div className="text-gray-500 text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-lg">No related articles found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedBlogs.map((blog) => (
                <article
                  key={blog.id || blog.slug}
                  className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-300"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={blog.image || "/placeholder.svg"}
                      alt={blog.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                      {blog.content
                        ? blog.content.substring(0, 120) + "..."
                        : "Read this interesting article to learn more."}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>January 10, 2024</span>
                      </div>
                      <Link
                        to={`/blogs/${blog.slug}`}
                        className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
