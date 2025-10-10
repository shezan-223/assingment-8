
import { useLoaderData, useParams } from 'react-router';
import { FaDownload } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { BiSolidLike } from "react-icons/bi";




const AppDetails = () => {
    const {id} =useParams()
    console.log(id);
    
    const appId =parseInt(id)
    
    const data = useLoaderData()
    console.log(data);
    
   const oneApp =data.find(app =>app.id === appId)
    console.log(oneApp);
    const {image,title,companyName,downloads,ratingAvg,reviews,rating,description,size}
    
    =oneApp ;

    const handleAddtoLocal =()=>{
        const existingList =JSON.parse(localStorage.getItem('install'))
       

       let updatedList =[]

       if(existingList){
        const isDupliacte =existingList.some(p=>p.id === oneApp.id)

         if(isDupliacte) return alert("Already install")

         

         updatedList =[...existingList,oneApp]
        

       }
       else{
        updatedList.push(oneApp)
       }
       localStorage.setItem("install",JSON.stringify(updatedList))
       
       
        // localStorage.setItem("install",JSON.stringify(oneApp))

    }
    
     

 
    
    return (
        <div>
        <div className='flex gap-10 mt-5 container mx-auto mb-10'>
            <section className='details-left '>
                <img className='w-[350px] h-[350px]' src={image} alt="" />
            </section>
            <section className='details-right border-b-1 border-gray-400 '>
                <h1 className='text-3xl font-semibold'>
                    {title}
                </h1>
                <p><small>Developed by <span className='text-violet-500'>{companyName}</span></small></p>
                <hr />

                <div className='download flex   gap-10 mt-10'>
                    <div>
                        <h1 className='text-2xl text-green-500'><FaDownload /></h1>
                        <p> download</p>
                        <h1 className='text-2xl font-bold'>{downloads}</h1>
                    </div>

                    <div>
                        <h1 className='text-2xl text-yellow-500'><FaStar /></h1>
                        <p> Average Rating</p>
                        <h1 className='text-2xl font-bold'>{ratingAvg}</h1>
                    </div>

                    <div>
                        <h1 className='text-2xl text-violet-400'><BiSolidLike /></h1>
                        <p>Total Reviews</p>
                        <h1 className='text-2xl font-bold'>{reviews}</h1>
                    </div>

                    
               


                </div>
                 <div className='flex flex-col' >


                    <button onClick={handleAddtoLocal}
                     className='bg-green-400 text-2xl text-white font-bold p-2 rounded-md mt-25 border-2'>Install Now :{size}MB</button>

                </div>

            </section>
            </div>
            <h1 className='text-2xl font-semibold'>Rating</h1>
        <div className="w-full md:w-[700px] h-[350px] bg-gray-50 rounded-lg shadow p-4" >

         
        </div>
      
        </div>
    );
};

export default AppDetails;  
// "image": "images.jpg",
// "title": "Candy Crush Saga",
// "companyName": "King",
// "id": 8,
// "description": "Match-3 puzzle game.",
// "size": 140,
// "reviews": 2500000,
// "ratingAvg": 4.0,
// "downloads": "1000M",
// "ratings": [
// { "name": "1 star", "count": 250000 },
// { "name": "2 star", "count": 300000 },
// { "name": "3 star", "count": 600000 },
// { "name": "4 star", "count": 800000 },
// { "name": "5 star", "count": 550000 }
// ]