import React from 'react';
import Img1 from "../../assets/5.jpg";
import Img2 from "../../assets/6.jpg";
import { delay, motion } from 'framer-motion';
import { SlideUp } from '../../utility/animation';


const JournalData =[
    {
        id:1,
        title: "An Unforgettable",
        about:
        "If you only have one day to visit yosemite National park and you want to make the out of it .",
        date:"January 30,2025",
        url:"#",
        Image: Img1,
        delay:0.2,
    },
    {
        id:2 ,
        title: "Symphonies in Steel ",
        about:
        "Crossing the Golden Gate Bridge from San Francisco, you arrive in march even before landing on told ground.",
        date: "Februrary 3,2025",
        url:"#",
        Image: Img2,
        delay: 0.4,
    }
];


const Journal = () => {
  return (
    <>
      <section className='container mt-40' id='Journal'>
        {/*header section */}
         <motion.div
                initial={{opacity:0}}
                animate={{opacity:1}}
                transition={{duration: 2,delay:0.2}}
                className='text-center md:max-w-[650px] mx-auto space-y-4'
                >
                    <p className='text-3xl'>The Journal</p>
                    <p>
                       Our favourite stories about public lands and opportunites for you to go involved in protecting your outdoor experienced.
                    </p>
                </motion.div>
                {/*cards section */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-14 place-items-center mt-20'>
                    {JournalData.map((data)=>(
                        <motion.div 
                        variants={SlideUp(data.delay)}
                        initial="hidden"
                        animate="visible"
                        key={data.id}>
                            <div className='overflow-hidden'>
                                <img src={data.Image} alt="" 
                                className='w-full  h-[350px]  object-cover'/>
                            </div>
                            {/*card text section  */}
                            <div className='space-y-1 py-6 text-center px-12 '>
                                <p className='uppercase'>{data.date}</p>
                                <p className='text-xl font-semibold font-merriweather'>{data.title}</p>
                                <p className='!mt-8'>{data.about}</p>
                            </div>
                            </motion.div>
                    ))}
                </div>
                {/*button section */}
        <button className='block mx-auto mt-6 text-brandBlue uppercase font-bold'>All Post</button>
      </section>
    </>
  );
}

export default Journal;
