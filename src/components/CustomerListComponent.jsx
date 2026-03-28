"use client";
import React from "react";
import useSWR from "swr";
import { Eye,Calendar  } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import SearchCustomerComponent from "@/components/SearchCustomerComponent";
const fetcher = (url) => fetch(url).then((res) => res.json());
export default function CustomersListComponent() {
  const { data, error, isLoading } = useSWR(
    "https://homework-api.noevchanmakara.site/api/v1/customers",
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

  return (
    <div>
       <div className="flex justify-between mt-7 mb-5 ">
              <h1 className="text-2xl font-bold ml-5">
              List of All Product
              </h1>
             <div className="mr-20">
               <SearchCustomerComponent/>
             </div>
            </div>

      <div className="ml-10 ">
        <table className="w-[1600px]  shadow-lg rounded-md mt-8  ">
          <thead className="font-bold">
            <tr>
              <td className="pl-15 pt-3">Customer Name</td>
              <td className="pr-10">Birthdate</td>
              <td>Amount Spent</td>
              <td>Action</td>
            </tr>
          </thead>
          <tbody>
            {data.payload.map((customers) => (
              <React.Fragment key={customers.customerId}>
                <tr>
                  <td className="pl-15 ​ pt-10 font-bold " >
                    {customers.firstName} {customers.lastName}
                  </td>
                  <td>
                    <p className="flex"><Calendar  className="text-gray-400"/>{customers.birthDate}</p>
                  </td>
                  <td>
                    <span className="text-green-400 font-bold">${customers.moneySpent}</span>
                  </td>
                  <td>
                    <Link href={"#"}>
                      <Button className="flex gap-2 bg-gray-100 shadow-lg w-40 rounded-2xl">
                        <Eye className="ml-3 " />
                        View Profile
                      </Button>
                    </Link>
                  </td>
                </tr>
                <tr >
                  <td className="pl-15" key={customers.id}>ID: {customers.customerId}</td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
