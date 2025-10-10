import React, { use } from 'react';
import useProduct from '../Hooks/useProduct';
import SingleApp from '../SingleApp/SingleApp';

const About = () => {
    const {products} =useProduct()
 
   console.log();
   
    
    return (

        <div>
            
            <h1>Apps;{products.length}</h1>
          <section className='text-center mb-3 '>

            <h1 className=' text-4xl font-semibold'>Trending Apps</h1>
            <p className='text-gray-400'>Explore All Trending Apps on the Market developed by us</p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-6'>
            

                {
                   products.map((app)=> <SingleApp key={app.id} app ={app}></SingleApp>)
                }
          
            </div>    
          
        
            </section>
        </div>

    );
};

export default About;