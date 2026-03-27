import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
     <div className="w-full h-full flex items-center justify-center gap-10">
      <h1>404 - Page Not Found</h1>
      <p>ERROR HX KRU</p>
      <Link href="/">Return Home</Link>
    </div>
  )
}
