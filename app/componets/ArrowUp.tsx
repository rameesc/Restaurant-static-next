'use client'

import { useEffect, useState } from "react"
import { FaArrowUp } from "react-icons/fa";

export function ArrowUp(){

    const [isHidden,serHidden]=useState(false)

    useEffect(()=>{

        function arrowUpHandler(){

            serHidden(window.scrollY >300 ?true:false)

        }

        window.addEventListener("scroll",arrowUpHandler)


        return ()=>window.removeEventListener("scroll",arrowUpHandler)
    },[])

    if(!isHidden) return

    function moveToupHandler(){
      
        window.scrollTo({
            behavior:'smooth',
            top:0
        })

    }

    return(
        <div  className=" fixed bg-bgYellow p-3 rounded-full border-2 border-black z-20 right-[50px] bottom-[50px]">
                <FaArrowUp onClick={moveToupHandler} />
        </div>
    )
}