import { useNavigate } from "react-router-dom";

const CategoryCard = ({ title, description, action }) => {

    const navigate = useNavigate();

  return (
    <div className="row mb-5" onClick={()=>{
        navigate(action);
    }}
    >
      <div className="col-10 offset-1">
        <div
          className="category-card text-center border rounded py-3"
          style={{ backgroundColor: "#FFF4F0", cursor:"pointer" }}
        >
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};
export default CategoryCard;
