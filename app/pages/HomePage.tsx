import { ArrowUp } from "../componets/ArrowUp";
import { Footer } from "../componets/Footer";
import { Gallery } from "../componets/Gallery";
import { Header } from "../componets/Headre";
import { Hero } from "../componets/Hero";




export function HomePage(){

    return(
        <div className="w-fit h-full">
            <ArrowUp/>
            <Header/>
            <Hero/>
            <Gallery/>
            <Footer/>
        </div>
    )
}