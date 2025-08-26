import React from "react";

const NotFound = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-700 text-white font-sans text-center">
        <h1 className="text-8xl font-extrabold tracking-widest drop-shadow-lg m-0">404</h1>
        <h2 className="text-3xl font-bold mt-4 mb-2">Page Not Found</h2>
        <p className="text-lg mb-8 text-white/85">
            Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <a
            href="/"
            className="px-6 py-3 bg-white text-purple-700 rounded-full font-semibold text-base shadow-md transition-colors duration-200 hover:bg-purple-700 hover:text-white"
        >
            Go Home
        </a>
    </div>
);

export default NotFound;
