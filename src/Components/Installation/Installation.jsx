import React, { useEffect, useState } from 'react';
import { FaStar } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";

const Installation = () => {

    const [wishInstall, setInstall] = useState([]);
    useEffect(()=>{
       const saveList =JSON.parse(localStorage.getItem('install'))
       if(saveList) setInstall(saveList)


    },[])
    
    
    return (
        <div className='space-y-6 '>
         <h1> install :{wishInstall.length}</h1>   


         <div className='space-y-3'>

       
       
        {wishInstall.map(p =><div className="card card-side bg-base-100 shadow-sm">
  
  
  <figure className='shadow-2xl'>
    <img className='w-[80px] h-[80px]'
      src={p.image}
      alt="Movie" />
  </figure>
  <div className="card-body shadow-2xl ">
    <h2 className="card-title">{p.title}</h2>

    <div className='flex '>

    <p className='text-green-400 text-[22px] font-semibold'>{p.companyName}</p>
    <p className='text-orange-400 text-[22px] font-semibold'><FaStar />{p.ratingAvg}</p>
<p className='text-gray-400 text-[22px] font-semibold'><FaDownload /> {p.size} MB</p>
    </div>

    <div className="card-actions justify-end">
      <button className="btn btn-primary">Uninstall</button>
    </div>
  </div>
</div>)}

         </div>
        </div>
    );
};

export default Installation;

// // "image": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Google_Maps_Logo_2020.svg",
// "title": "Google Maps",
// "companyName": "Google LLC",
// "id": 16,
// "description": "Get turn-by-turn navigation, explore local businesses, and discover places nearby. Save your favorite spots and share routes.",
// "size": 65,
// "reviews": 5500000,
// "ratingAvg": 4.3,
// "downloads": "1200M",
// "ratings": [
// { "name": "1 star", "count": 275000 },
// { "name": "2 star", "count": 412500 },
// { "name": "3 star", "count": 825000 },
// { "name": "4 star", "count": 1650000 },
// { "name": "5 star", "count": 2427500 }
// ]
// }
// ]