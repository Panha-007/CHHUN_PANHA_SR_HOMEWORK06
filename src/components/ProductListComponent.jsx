"use client";

import { Button } from "@/components/ui/button";
import { ArrowUpRight,Star  } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import SearchProductComponent from "./SearchProductComponent";

const fetcher = (url) => fetch(url).then((res) => res.json());
export default function ProductListComponent() {
  const { data, isLoading, error } = useSWR(
    "https://homework-api.noevchanmakara.site/api/v1/products",
    fetcher,
  );

  if (isLoading) {
    return (
      <h1 className="text-2xl font-bold text-red-500 text-center">Loading</h1>
    );
  }
  if (error) {
    return (
      <h1 className="text-2xl font-bold text-red-500 text-center">Error</h1>
    );
  }
  console.log(data.payload);

  return (
    <div >
      <div className="flex justify-between mt-7 mb-5 ">
        <h1 className="text-2xl font-bold ml-5">
        List of All Product
        </h1>
       <div className="mr-20">
         <SearchProductComponent/>
       </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ml-5">
        {data.payload.map((product) => (
          <div className="w-80 h-full min-h-[320px] bg-gray-200 shadow-xl rounded-3xl flex flex-col hover:-translate-y-2 duration-700" key={product.productId}> 
            <div className="w-full h-[200px] rounded-t-2xl ">
              <Image
                src={"https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSKp9OsE0vdrU66hRp-tu1u3kbRO7ZXdQ1UCA5akB4Qp-hDR-RZ"}
                alt="Macbook Pro M5"
                width={500}
                height={200}
                className="w-full h-full object-cover rounded-t-3xl relative"
                priority
              />
              <p className="absolute -my-48 mx-3 text-white font-extrabold text-sm">New</p>
              <div className="absolute -my-40 bg-white rounded-2xl px-3 mx-3 flex gap-1">
                <Star className="text-yellow-600 font-extrabold"/>
                <span className="font-extrabold">4.9</span>
              </div>
            </div>
            <div className="ml-4 flex flex-col flex-1 pb-4">
              <div className="flex mt-2 justify-between">
                <p className="text-blue-400 font-bold text-sm">FlAGSHIP SERIES</p>
                <p className="mr-5 mt-3 text-2xl font-bold">${product.price}</p>
              </div>
              <h2 className="text-2xl font-extrabold">{product.name}</h2>
              <p className="text-gray-500 line-clamp-1">{product.description}</p>
              <div className="flex-1" />
              <Link href={"/view-product-details"}>
                  <Button className="text-white text-lg bg-black w-70 mt-4">
                View Product <ArrowUpRight/>
              </Button>
              </Link>
            </div>
          </div>
        ))}
     </div>
    </div>
  );
}
