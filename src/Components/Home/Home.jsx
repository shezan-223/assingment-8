import React from 'react';
import Banner from '../Banner/Banner';
import Application from '../Application/Application';
import { useLoaderData } from 'react-router';

const Home = () => {
    const appdata =useLoaderData() ;
    // {}
  
    
    
    return (
        <div>
       <Banner></Banner>
       <Application appdata={appdata}></Application>



        </div>
    );
};

export default Home;