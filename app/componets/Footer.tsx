
import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
export function Footer(){
    return(
        <div className="w-full  flex flex-col justify-center items-center bg-darkBlack text-lightWhite">
             <div className="container flex justify-between flex-wrap gap-5  py-[30px]">

                <div className="flex flex-col gap-3">
                    <h1 className="text-[25px] font-bold text-bgYellow">Restaurantly</h1>
                    <div className=" text-lightWhite">
                        <p>A108 Adam Street</p>
                        <p>New York, NY 535022</p>

                    </div>
                    <div>
                        <p>Phone: +1 5589 55488 55</p>
                        <p>Email: info@example.com</p>

                    </div>
                    <div  className="flex gap-2">
                        <div className="icon">
                            <FaInstagram/>
                        </div>
                        <div className="icon">
                            <FaLinkedin/>
                        </div>
                        <div className="icon">
                            <FaFacebook/>

                        </div>
                    </div>
                    
                </div>
                <div>
                    <h1 className="text-[20px] font-black">Useful Links</h1>
                    <ul className="flex flex-col gap-2">
                      <Link href={"#"}>Home</Link>
                      <Link href={"#"}>Home</Link>
                      <Link href={"#"}>Home</Link>
                      <Link href={"#"}>Home</Link>
                      <Link href={"#"}>Home</Link>

                    </ul>
                    
                </div>
                <div>
                    <h1 className="text-[20px] font-black">Oru Services</h1>
                     <ul className="flex flex-col gap-2">
                      <Link href={"#"}>Home</Link>
                      <Link href={"#"}>Home</Link>
                      <Link href={"#"}>Home</Link>
                      <Link href={"#"}>Home</Link>
                      <Link href={"#"}>Home</Link>

                    </ul>
                </div>
                <div className="flex flex-col gap-2">
                    <h1 className="text-[20px] font-black">Oru NewSletter</h1>
                    <p className=" max-w-[200px]">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Soluta repellendus nesciunt eum earum ducimus tempora nostrum ipsa ipsam assumenda modi.</p>

                     <form action="">
                        <input type="text" className="border-1 border-lightWhite p-2 co tracking-wide " />
                        <button className="bg-bgYellow cursor-pointer p-2">Subscribe</button>
                     </form>
                </div>
             </div>
             <div className="w-full py-[35px] flex  items-center justify-center  border-t-2 border-t-bgYellow">
                <div className="px-5">
                    <p>© Copyright <span className="text-bgYellow font-bold">Restaurantly</span> All Rights Reserved</p>
                    <p>Designed by <span className="text-bgYellow">BootstrapMade</span> Distributed by <span className="text-bgYellow">ThemeWagon</span></p>
                </div>
             </div>
        </div>
    )
}