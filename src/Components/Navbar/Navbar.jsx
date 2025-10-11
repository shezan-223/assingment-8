
import React from 'react';

import { FaGithub } from "react-icons/fa";


import { Link, Links, NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='container mx-auto flex justify-between items-center'>


    <section className='logo flex items-center'>
        <img className='w-[40px] h-[40px]' src="/assets/logo.png" alt="" />
         <h1 className='text-violet-500 font-bold text-2xl'>HERO.IO  </h1>
        </section>        

        <section className='link  flex gap-1 no-underline font-bold   '>
           <NavLink to="/home" className={"text-violet-500"}>Home</NavLink>
           <NavLink to="/about">About</NavLink>
           <NavLink to="/Installation">Installation</NavLink>
        </section>




        <section className='btn  bg-gradient-to-r from-violet-600 to-purple-400 text-2xl'>
            <button className='text-white flex items-center gap-1 p-3 '><FaGithub /> contribution</button>
        </section>









        </div>
    );  
};

export default Navbar;