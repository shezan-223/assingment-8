import React, { useEffect, useState } from 'react';
import { FaStar } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';

const Installation = () => {

    const [wishInstall, setInstall] = useState([]);
    useEffect(()=>{
       const saveList =JSON.parse(localStorage.getItem('install'))
       if(saveList) setInstall(saveList)


    },[])

    
   
    const handleRemove =(id)=>{
        const existingList =JSON.parse(localStorage.getItem('install'))
       

       let updatedList =  existingList.filter(p =>  p.id !== id)

setInstall(updatedList)

       localStorage.setItem("install",JSON.stringify(updatedList))




    
        

         

       
        

       
       
       
    }




const notify = () => toast("App uninstall");
    
    
    return (
        
        <div className='space-y-6 '>
         <h1 className='text-2xl font-bold shadow-2xl container mx-auto'> install :{wishInstall.length}</h1>   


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

    <div  className="card-actions justify-end" onClick={notify}>
      <button onClick={() => handleRemove(p.id)}   className="btn btn-primary">Uninstall</button>
    </div>
  </div>
</div>)}

         </div>
        </div>
    );
};

export default Installation;

