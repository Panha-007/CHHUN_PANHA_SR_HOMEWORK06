import React from 'react'
import {Search } from "lucide-react";
export default function SearchProductComponent() {
  return (
    <div>
      <div className="flex bg-gray-100 p-3 rounded-full text-center gap-2 ">
         <Search className="text-gray-400"/>
        <input type="text" 
         placeholder='search product'
            className="focus:outline-none "
        />
       
      </div>
    </div>
  )
}
