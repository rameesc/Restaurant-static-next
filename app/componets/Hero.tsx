'use client'
import Image from "next/image";
import heroImg from '../../public/img/hero-bg.jpg'

export function Hero(){
    return(
        <div className=" w-full h-[100vh]">
{/* relative before:content-[''] before:absolute before:top-0 before:left-0 before:w-[100px] before:h-full before:bg-[#8b2a2a] */}
            <div className="w-full h-screen relative image-wrapper">

                <Image 
                 src={heroImg}
            
                 alt="imh"
                className="w-full h-full"
                width={200}
                height={200}
               />

               <div className=" absolute z-10 container  flex flex-wrap gap-5 justify-between py-5 items-center top-[50%] left-[50%]  translate-x-[-50%] translate-y-[-50%] ">
                <div className=" flex  flex-col gap-2">

                    <h1 className="text-[30px] text-white font-bold">Welcome to <span className="text-bgYellow">Restaurantly</span></h1>
                      <p className="text-[22px] text-white ">Delivering great food for more than 18 years!</p>
                    <div className=" grid grid-cols-2  gap-4 w-[300px]  ">
                    <button className="btn">OUR MENU</button>
                    <button className="btn">BOOK A TABLE</button>
                   </div>

                </div>
                <div className="w-[120px] h-[120px] rounded-full bg-[#bb7f1180] flex justify-center  overflow-hidden items-center">
                    <div className="w-[90px] h-[90px] flex justify-center items-center     relative  rounded-full bg-bgYellow outer-border">
                        <div className="triangle-clip "></div>
                        
                        
                    </div>
                    
                </div>
                
               </div>
            </div>
           
            
           
        </div>
    )
}