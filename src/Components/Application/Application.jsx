import React, { Suspense } from 'react';
import SingleApp from '../SingleApp/SingleApp';
import useProduct from '../Hooks/useProduct';
import { Link } from 'react-router';
const Application = ({appdata}) => {
const {products,loading,error} =useProduct()
console.log(products);



      const fetureData =products.slice(0,6)
    return (
        <div>
            <section className='text-center mb-3 '>

            <h1 className=' text-4xl font-semibold'>Trending Apps</h1>
            <p className='text-gray-400'>Explore All Trending Apps on the Market developed by us</p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-6'>
            <Suspense fallback={<span>loading...</span>}>

                {
                   fetureData.map((app)=> <SingleApp key={app.id} app ={app}></SingleApp>)
                }
            </Suspense>
            </div>    
          
        
            </section>
            <div className='flex justify-center items-center mb-5'>
            <Link to="/about">
             <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-2 text-2xl text-white font-semibold  "> Show All</button>
            </Link>        
            </div>
        </div>
    );
};

export default Application;