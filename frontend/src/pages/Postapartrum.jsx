import Header from "../components/Header";
import PostpartumRiskAssessment from "../components/PostpartumRiskAssessment";

const Postapartrum = () => {
  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <Header />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-10">
          <PostpartumRiskAssessment />
        </div>
      </div>
    </div>
  );
};

export default Postapartrum;
