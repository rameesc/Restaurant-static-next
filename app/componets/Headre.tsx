'use client'

import Link from "next/link"
import { MdEmail } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { MdMenu } from "react-icons/md";
import { useEffect, useState } from "react";
export function Header(){
    const [scroll,setScroll]=useState(0)

    useEffect(()=>{

        function scrollItem(){
          

           setScroll(window.scrollY >50 ?50 :0)

        }

        window.addEventListener("scroll",scrollItem)

        return ()=> window.removeEventListener("scroll",scrollItem)
    },[])

    return(
        <div className={`w-full translate-y-[-${scroll}px] transition duration-500  z-20 fixed flex justify-center items-center gap-2 flex-col`}>
          <div className=" flex justify-center py-2 w-full">
            <div className="container flex justify-between ">
                <div className="flex gap-4 text-white items-center">
                    <div className="flex gap-1 items-center">
                        <MdEmail className="text-bgYellow"/>
                        <p>contact@example.com</p>
                    </div>
                    <div className="hidden md:flex gap-1 items-center">
                        <IoCall className="text-bgYellow"/>
                        <p>-1 562882269268</p>
                    </div>
                    
                </div>
                <div>
                   <p> <span>EN</span> / <span>De</span></p>
                </div>
            </div>
          </div>

            <div className="w-full  flex justify-center bg-[#0c0b099f] py-2  ">

             <div className="container text-center items-center  flex justify-between py-2 ">
                <h1 className=" font-bold text-[30px] text-white ">Restaurantly</h1>
                 <nav className=" hidden md:flex gap-5 text-white ">
                
                   <Link href={'/'}>Home</Link>
                   <Link href={'/'}>About</Link>
                   <Link href={'/'}>Menu</Link>
                   <Link href={'/'}>Special</Link>
                 </nav>

                 <button className="hidden md:block border-2 px-5 py-1 rounded-full text-white bg-black font-medium  border-bgYellow">BOOK A TABLE</button>
                <div className=" block md:hidden">
                   <MdMenu className="text-lightWhite text-[30px] cursor-pointer"/>
                </div>
             </div>
            </div>

            

        </div>
    )
}