import { useEffect } from "react"
import { useNavigate } from "react-router-dom";
import { Card } from "../Components";
import {useFetch} from "../../hook/useFetch";


export const MovieList = ({title , apiPath}) => {
  console.log(apiPath);

 
 const {data:movies}= useFetch(apiPath);


  useEffect(()=>{
    document.title=title;
  });

  const navigator= useNavigate();
  return (
    <div>
      <main className="container">
        {title=="GUIDE TO GREAT MOVIES"? <div className="bg-body-tertiary p-5 border mb-5">
          <h3 className="text-info">Enjoy the world of MovieBliss </h3>
          <p className="lead">Discover stories that move you</p>
          <p>Uncover hidden gems and timeless classics with MovieBliss.</p>
          <button className="btn btn-info" onClick={()=>{navigator("/movies/upcoming")}}>Explore Now</button>
        </div> :""}
        <h5 className="text-info py2 border-bottom">{title}</h5>

      

        <div className="row row-cols-1  row-cols-md-2 row-cols-lg-3 g-3 py-2">
      {movies.map((movie)=>{
          return <Card  key={movie.id} movie={movie}/>
      }
  )}
        </div>
       

      </main>
    </div>
  );
};


