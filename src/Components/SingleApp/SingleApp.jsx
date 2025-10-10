
import { FaStar } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { Link } from "react-router";
const SingleApp = ({app}) => {

 
const {image,downloads,title,ratingAvg,id}  =app

    
    return ( 
<>
      
       <Link to={`/appDetails/${id}`}>
<div className="card bg-base-100 w-96 shadow-sm ">
  <figure className="">
    <img className=" h-[316px]"
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
    {title}
      
    </h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-between">
      <div className="badge badge-outline text-green-400 "> <MdDownload />{downloads}</div>
      <div className="badge badge-outline text-orange-300"><FaStar /> {ratingAvg}</div>
    </div>
  </div>
</div>
       
       </Link>
            
        
            
       
       
    </>);
};

export default SingleApp;
// {
//     "image": "https://upload.wikimedia.org/wikipedia/commons/0/08/Gmail_Icon_%282020%29.svg",
//     "title": "Gmail",
//     "companyName": "Google LLC",
//     "id": 7,
//     "description": "Email made easy and secure with smart organization, spam protection, and more.",
//     "size": 90,
//     "reviews": 59000000,
//     "ratingAvg": 4.3,
//     "downloads": 10000000000,
//     "ratings": [
//       { "name": "1 star", "count": 3000000 },
//       { "name": "2 star", "count": 2000000 },
//       { "name": "3 star", "count": 6000000 },
//       { "name": "4 star", "count": 14000000 },
//       { "name": "5 star", "count": 34000000 }
//     ]
//   }