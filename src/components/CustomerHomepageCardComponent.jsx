"use client";
import { Users,ArrowRight  } from "lucide-react";
import Image from "next/image";
import { Button } from "./ui/button";
import useSWR from "swr";
import Link from "next/link";
const fetcher = (url) => fetch(url).then((res) => (res.json()))
export default function CustomerHomepageCardComponent() {

  const {data,error,isLoading} = useSWR(
     "https://homework-api.noevchanmakara.site/api/v1/customers",
    fetcher,
  )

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
  console.log(data)
  const customerCount = data?.payload?.length || 0;
  
  return (
    <div className="group relative w-full max-w-md h-[700px] bg-gradient-to-br from-amber-50 to-white rounded-[2.5rem] p-8 flex flex-col justify-between overflow-hidden border border-amber-100 shadow-[0_20px_50px_rgba(245,158,11,0.05)] transition-all duration-500 hover:shadow-[0_40px_80px_rgba(245,158,11,0.1)] hover:-translate-y-2">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl group-hover:bg-amber-300/40 transition-colors duration-700" />
      <div className="relative z-10 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="bg-amber-500/10 text-amber-600 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full">
            Management
          </span>
          <Users className="size-3 text-amber-500" />
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight mt-2 italic">
          Customer <span className="text-amber-500">Panel</span>
        </h2>
        <p className="text-slate-400 text-sm font-medium">
          Manage your community with ease.
        </p>
      </div>
      <div className="relative z-10 flex items-center justify-center py-4 transition-transform duration-700 group-hover:scale-110">
        <Image
          src={"data:image/jpeg;base64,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"}
          alt="customer illustration"
          width={0}
          height={0}
          className="w-full h-auto drop-shadow-[0_35px_35px_rgba(245,158,11,0.3)] object-contain"
          priority
        />
      </div>
      <div className="relative z-10 w-full flex items-center justify-between border-t border-amber-100/50 pt-6">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
            Total Users
          </span>
         
          <span className="text-2xl font-black text-slate-800">{customerCount}</span>
        </div>
        <Link href={"/customer"}>
          <Button className="group/btn bg-amber-300 hover:bg-amber-500 text-white h-14 px-8 rounded-2xl font-bold shadow-lg shadow-amber-200 transition-all active:scale-95 flex gap-2">
            View All
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
