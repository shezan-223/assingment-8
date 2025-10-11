
import { Link, useLoaderData, useParams } from 'react-router';
import { FaDownload } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { BiSolidLike } from "react-icons/bi";
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';



const AppDetails = () => {
    const {id} =useParams()
    console.log(id);
    
    const appId =parseInt(id)
    
    const data = useLoaderData()
    
    
   const oneApp =data.find(app =>app.id === appId)
    console.log(oneApp);


    if (!oneApp) 
        return <div className='flex flex-col justify-center items-center text-center mt-10 '>
            
            <img className='lg: h-[500px] lg:w-[750px] ' src="/assets/App-Error.png" alt="" />
            <h2 className="text-4xl  font-bold">App not found</h2>
            <p>The App you are requesting is not found on our system.  please try another apps</p>

          <Link to={-1}>
           <button className='bg-gradient-to-r from-violet-600 to-purple-400 flex-none p-2 px-3 rounded-2xl text-white'>Go back</button> </Link>
          
        </div> 




    const {image,title,companyName,downloads,ratingAvg,reviews,rating,description,size}
    
    =oneApp ;

     const chartData = oneApp.ratings.map((r) => ({
    name: r.name,   
    
    count: r.count, 
    
  }));

    console.log(chartData);
    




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

         
      <ResponsiveContainer width="100%" height="100%">
      <BarChart
        width={500}
        height={300}
        data={chartData}
        layout="vertical"
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#FF8811" activeBar={<Rectangle fill="pink" stroke="blue" />} />
        <Bar dataKey="downlods" fill="#82ca9d" activeBar={<Rectangle fill="gold" stroke="purple" />} />
      </BarChart>
    </ResponsiveContainer>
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