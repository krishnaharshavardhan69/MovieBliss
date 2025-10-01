import backup from "../Pages/back.png";
import {Link} from "react-router-dom";
export const Card = ({movie}) => {
  const {poster_path,id,overview,title,vote_average,vote_count} =movie;

  const image=poster_path?`https://image.tmdb.org/t/p/original${poster_path}`:backup.png
  return (
    <div className="col">
      <div className="card shadow-sm" title={title}>
         <img src={image} className="card-img-top"></img>
        <div className="card-body">
          <h5 className="card-title text-danger text-overflow-1" >{movie.title}</h5>
          <p className="card-text text-overflow-2">{overview}</p>
          <div className="d-flex align-items-center justify-content-between">
            <Link to={`/movie/${id}`} className="btn btn-sm btn-outline-info stretched-link">
            Read More</Link>
            <small><i className="bi bi-star-fill text-warning"></i>
             {vote_average} | {vote_count} Reviews</small>
          </div>
        </div>
      </div>
    </div>
  )
}


