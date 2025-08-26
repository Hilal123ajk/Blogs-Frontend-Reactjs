import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">BlogSpace</h1>
                <nav className="hidden md:flex space-x-8">
                <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
                    Home
                </Link>
                
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
                    About
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
                    Contact
                </a>
                </nav>
            </div>
            </div>
        </header>
    );
}