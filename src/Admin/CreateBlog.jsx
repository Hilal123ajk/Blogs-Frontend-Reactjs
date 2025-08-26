import { useEffect } from "react"
import { useState } from "react"
import Nav from "./Nav"
import { getCookie } from "../Utils"
import { ImageIcon, Check, ChevronDown } from "lucide-react"

export default function CreateBlog() {

    const [categories, setCategories] = useState([]);
    const [imageName,  setImageName] = useState("")
    const [submitButtonTextStatus, setSubmitButtonTextStatus] = useState({
        text: "Create Blog Post",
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
        console.log(data);
        setCategories(data)
      
        } catch (error) {
        console.log(error)
        }
    }

    useEffect(() => {
        getCategroies();
    }, [])

    function handleCreateBlogSubmit(e) {
        e.preventDefault()

        setSubmitButtonTextStatus({
            text: "Creating...",
            type: "button", 
        })
        
        const formData = new FormData(e.target);

        setTimeout(() => {
            fetch("http://127.0.0.1:8000/api/admin/create-blog", {
                method: "POST",
                headers: {
                Authorization: `Bearer ${auth_token}`,
                },
                body: formData,
            });

            setSubmitButtonTextStatus({
                text: "Success!",
                type: "button",
            })

            setTimeout(() => {
                window.location.href = "/admin/dashboard";
            }, 1000);
        }, 800);

        
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">

        {/* Navbar */}
        <Nav />

        {/* Main Content */}
        <div className="max-w-5xl mx-auto px-6 py-8">
            <div className="mb-6 ml-2">
            <h1 className="text-3xl font-bold text-gray-900">Create New Blog Post</h1>
            <p className="text-gray-600 mt-2">Share your thoughts and ideas with the world</p>
            </div>

            {/* Blog Creation Form */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
            <form method="POST" action="" onSubmit={handleCreateBlogSubmit} className="space-y-8">
                {/* Title Input */}
                <div className="space-y-2">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Blog Title <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    placeholder="Enter an engaging title for your blog post"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                    required
                />
                </div>

                {/* Category Dropdown */}
                <div className="space-y-2">
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                    Category <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                    <select
                    id="category"
                    name="category_id"
                    className="appearance-none w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white pr-10"
                    required
                    >
                    <option value="" disabled selected>
                        Select a category
                    </option>
                    {
                        categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))
                    }
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <ChevronDown className="h-5 w-5 text-gray-400" />
                    </div>
                </div>
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Featured Image</label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                        <div className="space-y-1 text-center">
                            <div className="mx-auto h-12 w-12 text-gray-400 rounded-full bg-gray-200/70 flex items-center justify-center">
                                <ImageIcon className="h-6 w-6" />
                            </div>
                            <div className="flex text-sm text-gray-600">
                                <label
                                    htmlFor="image-upload"
                                    className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                                >
                                    <span>Upload an image</span>
                                    <input
                                        id="image-upload"
                                        name="image"
                                        type="file"
                                        accept="image/*"
                                        className="sr-only"
                                        onChange={e => {
                                            const file = e.target.files && e.target.files[0];
                                            setImageName(file ? file.name : "");
                                        }}
                                    />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                            {imageName && (
                                <p className="text-xs text-green-600 mt-2">Selected: {imageName}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Content Textarea */}
                <div className="space-y-2">
                <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                    Blog Content <span className="text-red-500">*</span>
                </label>
                <textarea
                    id="content"
                    name="content"
                    rows={12}
                    placeholder="Write your blog content here..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                    required
                ></textarea>
                <p className="text-xs text-gray-500">
                    Tip: You can use Markdown formatting for headings, lists, and more.
                </p>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                <button
                    type={submitButtonTextStatus.submit}
                    className="group relative flex justify-center items-center py-3 px-6 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30"
                >
                    <Check className="-ml-1 mr-2 h-4 w-4" />
                    {submitButtonTextStatus.text}
                </button>
                </div>
            </form>
            </div>

            {/* Tips Section */}
            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6">
            <h3 className="text-lg font-medium text-blue-800 mb-2">Tips for a Great Blog Post</h3>
            <ul className="space-y-2 text-sm text-blue-700">
                <li className="flex items-start">
                <Check className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                <span>Use a compelling title that grabs attention</span>
                </li>
                <li className="flex items-start">
                <Check className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                <span>Include a high-quality featured image</span>
                </li>
                <li className="flex items-start">
                <Check className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                <span>Structure your content with headings and subheadings</span>
                </li>
                <li className="flex items-start">
                <Check className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                <span>Keep paragraphs short and focused for better readability</span>
                </li>
                <li className="flex items-start">
                <Check className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                <span>End with a clear call-to-action for your readers</span>
                </li>
            </ul>
            </div>
        </div>
        </div>
    )
}
