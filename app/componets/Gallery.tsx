
import Image from 'next/image'
import gallery from '../datas/gallery.json'
import img from '../../public/img/hero-bg.jpg'

export function Gallery(){

    return(
        <div className="bg-black w-full h-[100%] flex  items-center flex-col">

            <div className="container py-[80px]">
                <div>
                    <div className="flex  items-center gap-2">
                        <span className="text-white text-[25px]">Gallery</span>
                         <div className="w-[200px] border-t-2 border-t-bgYellow"></div>
                    </div>
                    <h1 className="text-[35px] font-bold text-bgYellow">Some photos from Oru Restaurant</h1>
                    
                </div>
            </div>

            <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 py-10 gap-1.5 px-1'>
                {gallery.map((item)=>(
                    <div key={item.id} className='overflow-hidden'>
                        <Image
                          src={item.img}
                          alt='img'
                          width={100}
                          className='w-full h-[250px]  hover:scale-[1.2] transition  duration-500 '
                          height={400}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}