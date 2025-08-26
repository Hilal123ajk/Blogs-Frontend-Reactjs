"use client"

import { useEffect } from "react"
import { useState } from "react"
import Nav from "./Nav"
import { Link } from 'react-router-dom';
import { getCookie } from "../Utils"
import { Plus, Trash2, BookOpen, TrendingUp, Users, FileText } from "lucide-react"

export default function AdminDashboard() {
  const [categories, setCategories] = useState([])
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [categoryName, setCategoryName] = useState("")

  const [submitButtonTextStatus, setSubmitButtonTextStatus] = useState({
    text: "Add Category",
    type: "submit",
  })

  const auth_token = getCookie("auth_token")

  const getCategroies = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/admin/categories", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth_token}`,
        },
      })

      const data = await response.json()
      setCategories(data)
      setLoading(false)
      // console.log(data);
    } catch (error) {
      console.log(error)
    }
  }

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
    getCategroies();
    getBlogs();
  }, [])

  function handleSubmit(e) {
    e.preventDefault()

    setSubmitButtonTextStatus({
      text: "Adding...",
      type: "button", // Change to button to prevent multiple submissions
    })
    try {
      fetch("http://127.0.0.1:8000/api/admin/create-cateogry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth_token}`,
        },
        body: JSON.stringify({ name: categoryName, description: "Category description" }),
      })

      setSubmitButtonTextStatus({
        text: "Success!",
        type: "button",
      })

      setTimeout(() => {
        setSubmitButtonTextStatus({
          text: "Add Category",
          type: "submit",
        })
      }, 700)
      setCategoryName("") // Clear the input field after submission
      getCategroies()
    } catch (error) {
      console.log(error)
    }
  }

  function handleCategoryDeleteSubmit(e) {
    e.preventDefault()

    const categoryId = e.target.elements.category_id.value;

    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this category?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://127.0.0.1:8000/api/admin/category/delete/${categoryId}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${auth_token}`,
          },
        })

        getCategroies()
      }
    })

  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Navbar */}
      <Nav />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-2xl shadow-2xl">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative p-8 md:p-12">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Welcome back, Laravel + React! 👋</h2>
                <p className="text-blue-100 text-lg md:text-xl mb-6 max-w-2xl">
                  Manage your content, track performance, and grow your audience with our powerful admin tools.
                </p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-white/20 rounded-lg">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Total Blogs</p>
                    <p className="text-white text-2xl font-bold">24</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-white/20 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Views This Month</p>
                    <p className="text-white text-2xl font-bold">12.5K</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-white/20 rounded-lg">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Active Readers</p>
                    <p className="text-white text-2xl font-bold">1.2K</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Management */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100">
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Categories</h3>
                <p className="text-gray-600">Organize your content with custom categories</p>
              </div>
            </div>

            {/* Add Category Form */}
            <form onSubmit={handleSubmit} className="mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                    type="text"
                    placeholder="Enter new category name..."
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    name="category"
                  />
                </div>
                <button
                  type={submitButtonTextStatus.type}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{submitButtonTextStatus.text}</span>
                </button>
              </div>
            </form>

            {/* Categories List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {loading ? (
                <div className="col-span-full flex items-center justify-center py-12">
                  <div className="flex items-center space-x-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                    <span className="text-gray-600 font-medium">Loading categories...</span>
                  </div>
                </div>
              ) : categories.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <span className="text-gray-500 font-medium">No categories found</span>
                  <p className="text-gray-400 text-sm mt-2">Create your first category to get started</p>
                </div>
              ) : (
                categories.map((category) => (
                  <div
                    key={category.id || category.name}
                    className="group relative bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                        <span className="text-gray-900 font-medium">{category.name}</span>
                      </div>
                      <form method="POST" action="" onSubmit={handleCategoryDeleteSubmit}>
                        <input type="hidden" name="category_id" value={category.id} />
                        <button
                          type="submit"
                          className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </form>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Blogs Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100">
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Recent Blogs</h3>
                <p className="text-gray-600">Your latest published content</p>
              </div>
              <button className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              {/* Blog Card  */}
              {
                blogs.map((blog) => (
                    <div className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-300"
                    key={blog.id}
                    >
                        <div className="relative overflow-hidden"
                        
                        >
                        <img
                            src={blog.image}
                            alt="Blog 1"
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        <div className="p-6">
                        <h4 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                            {blog.title}
                        </h4>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                            {blog.content}
                        </p>
                        <button className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
                            
                            <Link to={`/blogs/${blog.slug}`}>
                              Read More
                            </Link>
                            <svg
                            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                        </div>
                    </div>
                ))
              }
              

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
