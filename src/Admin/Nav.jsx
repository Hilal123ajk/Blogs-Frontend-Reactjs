"use client"
import { removeCookie } from "../Utils"
import { Link } from "react-router-dom"
import { Heart, Plus, LogOut } from "lucide-react"

export default function Nav() {
  function handleClick() {

    Swal.fire({
      title: "Are you sure?",
      text: "You want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        removeCookie("auth_token")
        window.location.href = "/admin/login" // Redirect to login page after logout
      }
    })
  }

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Admin Menu */}
          <div className="flex items-center space-x-8">
            <Link
              to="/admin/dashboard"
              className="group flex items-center space-x-2 text-gray-700 hover:text-rose-600 transition-all duration-200"
            >
              <div className="p-2 rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 group-hover:from-rose-100 group-hover:to-pink-100 transition-all duration-200">
                <Heart className="w-5 h-5 text-rose-600" />
              </div>
              <span className="font-medium">Dashboard</span>
            </Link>
            <Link
              to="/"
              className="group flex items-center space-x-2 text-gray-700 hover:text-rose-600 transition-all duration-200"
            >
              <span className="font-medium">View Blogs</span>
            </Link>
            <Link
              to="/admin/create-blog"
              className="group flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-all duration-200"
            >
              <div className="p-2 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 group-hover:from-blue-100 group-hover:to-indigo-100 transition-all duration-200">
                <Plus className="w-5 h-5 text-blue-600" />
              </div>
              <span className="font-medium">Create Blog</span>
            </Link>
          </div>

          {/* Logout Button */}
          <button
            className="group flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-xl shadow-lg shadow-red-500/25 hover:shadow-xl hover:shadow-red-500/30 hover:from-red-600 hover:to-red-700 transition-all duration-200 transform hover:-translate-y-0.5"
            onClick={handleClick}
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
