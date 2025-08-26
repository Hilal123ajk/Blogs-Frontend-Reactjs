"use client"
import { Calendar, ArrowRight } from "lucide-react"
import { useEffect } from "react"
import { useState } from "react"
import  Header from "./Header"
import { Link } from 'react-router-dom';

export default function Home() {

    const [blogs, setBlogs] = useState([])

    const getBlogs = async () => {
    try {
        const response = await fetch("http://127.0.0.1:8000/api/all-blogs", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const data = await response.json();
        setBlogs(data.blogs)
    } catch (error) {
        console.log(error)
    }
  }

  // Simulating fetching categories from an API
  useEffect(() => {
    getBlogs();
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Discover Amazing Stories</h1>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Explore a world of knowledge, insights, and inspiration through our carefully curated collection of
            articles.
          </p>
        </div>
      </section>

      {/* Blog Cards Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Articles</h2>
            <p className="text-gray-600 text-lg">Discover insights, tips, and stories</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            

            {/* Blog Card */}
            {
                blogs.map((blog) => (
                  <article className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-300"
                    key={blog.id}
                    >
                        <div className="relative overflow-hidden">
                            <img
                            src={blog.image}
                            alt="Building Healthy Habits"
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                            {blog.title}
                            </h3>
                            <p className="text-gray-600 mb-4">
                            {blog.content.split(" ").slice(0, 30).join(" ")} 
                            ...
                            </p>

                            <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <Calendar className="w-4 h-4" />
                                <span>
                                    {
                                        new Date(blog.created_at).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "long",
                                            day: "numeric"
                                        })
                                    }
                                </span>
                            </div>
                            <button className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
                                <Link to={`/blogs/${blog.slug}`}>
                                  <span>Read More</span>
                                </Link>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                            </button>
                            </div>
                        </div>
                      </article>
                ))
            }
            

           
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold mb-4">BlogSpace</h3>
              <p className="text-gray-400 mb-6">
                Your go-to destination for insightful articles, expert opinions, and inspiring stories.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Categories</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Technology
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Lifestyle
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Business
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2024 BlogSpace. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
