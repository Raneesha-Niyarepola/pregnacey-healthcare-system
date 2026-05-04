import Header from "../components/Header";
import UltrasoundImagePredictor from "../components/UltrasoundImagePredictor";

const UltrasoundImageDetector = () => {
  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <Header />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-10">
          <UltrasoundImagePredictor />
        </div>
      </div>
    </div>
  );
};
export default UltrasoundImageDetector;
