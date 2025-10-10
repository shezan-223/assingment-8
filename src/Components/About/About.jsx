import React, { use, useState } from 'react';
import useProduct from '../Hooks/useProduct';
import SingleApp from '../SingleApp/SingleApp';

const About = () => {
    const {products} =useProduct()
 
   const [search ,setSearch ] =useState('')

   const term= search.trim().toLocaleLowerCase()
   
    const searchApp = term ?  products.filter(app =>app.title.toLocaleLowerCase().includes(term)) :products   

    return (

        <div>
            
            
          <section className='text-center container mx-auto mb-3 '>

            <h1 className=' text-4xl font-semibold'>Trending Apps</h1>
            <p className='text-gray-400'>Explore All Trending Apps on the Market developed by us</p>
        
        </section>
        <div className='flex justify-between container mx-auto'>

        <h1 className='text-2xl font-bold  text-left'>ALL Apps :<span className=' text-gray-400'> ({searchApp.length})</span></h1>
       
        <input  value={search }
        onChange={(e)=>setSearch(e.target.value)} className='border-1 p-2 bg-gray-300' type="search" placeholder='search Here ' />
        </div>



       
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-6'>
            

                {
                   searchApp.map((app)=> <SingleApp key={app.id} app ={app}></SingleApp>)
                }
          
            </div>    
          
        
            
        </div>

    );
};

export default About;