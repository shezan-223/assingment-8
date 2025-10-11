import React from 'react';

const Banner = () => {
    return (
        <div>
                 <section className='text-center  mt-2 '>

            <h1 className='text-6xl font-bold'>We Build</h1> <br />
            <h1 className='text-6xl font-bold'> <span className='text-violet-500'>Productive </span> Apps</h1>

            <p className='w-[1440px] mx-auto text-center mt-2 mb-3'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            </section>

    <section className='flex justify-center items-center gap-4 mb-4'>
        <button className='border-1 border-gray-400 p-2  font-bold flex items-center justify-between'><img className='h-[32px] ' src="../unnamed.png" alt="" /> Google Play</button>

         <button className='border-1 border-gray-400 p-2 font-bold flex items-center justify-between'><img className='h-[32px] ' src="../app-store-og.png" alt="" />App store </button>
    </section>

    <section className='flex justify-center items-center'>
        <img src="/assets/hero.png" alt="" />
    </section>
    <section className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>
        <h1 className='text-white text-4xl font-semibold text-center py-3'>Trusted by Millions, Built for You</h1>
        
        
        <section className='flex justify-evenly text-center mt-3 pb-5 mb-5'>


    <div>
        <h1 className='banner-head'>Total Downloads</h1>
        <h2 className='banner-middle'>29.6M</h2>
        <h3 className='banner-head'> 21% more than last month</h3>
        
        </div>    

        <div>
        <h1 className='banner-head'>Total Reviews</h1>
        <h2 className='banner-middle'>906K</h2>
        <h3 className='banner-head'> 46% more than last month</h3>
        
        </div> 
        
        <div>
            <h1 className='banner-head'>Active Apps</h1>
        <h2 className='banner-middle'>132+</h2>
        <h3 className='banner-head'> 31 more will Launch</h3>
        
        </div> 
        


        </section>



    </section>

            
        </div>
    );
};

export default Banner;