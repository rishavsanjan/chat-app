'use client'
import Image from "next/image";
import Login from "./(auth)/login/page";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLogged(true);
      return;
    }
  }, []);

  if (isLogged === false) {
    return (
      <Login />
    )
  }
  return (
    <div className="flex">
      <div className="w-1/12 bg-[#1D1F1F] border-x h-screen border-gray-700">
        <p>ad</p>
      </div>
      <div className="w-1/4 bg-[#161717] p-4 flex flex-col gap-2 items-start">
        <h1 className="text-xl font-bold text-white">WhatsApp</h1>
        <input className="bg-[#2E2F2F] text-white p-2 border-none rounded-full w-full text-sm hover:outline-green-500 outline transition-all duration-300" placeholder="Search or start a new chat" />
      </div>
      <div className="">

      </div>
    </div >
  );
}
