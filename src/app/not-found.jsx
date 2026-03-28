import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="text-3xl md:text-4xl font-extrabold text-black -mt-10 mb-10 ">Oops! Page not found.</h1>
      <p className="text-gray-500 mb-8 text-center max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Don&apos;t worry, our products are still here!
      </p>
      <div className="flex gap-4 mb-8">
        <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow hover:bg-blue-700 transition">
           Back to Homepage
        </Link>
        <Link href="/product" className="px-6 py-3 bg-white border border-gray-200 text-gray-800 rounded-lg font-semibold shadow hover:bg-gray-100 transition">
           Browse Products
        </Link>
      </div>
      <div className="text-xs text-gray-400">
        Need help? <a href='#' className="text-blue-600 hover:underline">Contact Support</a>
      </div>
    </div>
  )
}
