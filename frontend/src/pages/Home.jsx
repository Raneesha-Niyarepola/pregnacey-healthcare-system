import CategoryCard from "../components/CategoryCard";
import Header from "../components/Header";
import ChatUI from "../components/ChatUI";

const Home = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12p-0">
          <Header />
        </div>
      </div>

      <div className="row">
        <div className="col-12" style={{
          backgroundImage:"url('/p3.jpeg')",
          backgroundSize:"contain",
          backgroundPosition:"center",
          height:"100vh",
          backgroundRepeat:"no-repeat"
        }}>
          <div className="row justify-content-end mt-5 pt-5">
            <div className="col-6 d-flex flex-column justify-content-end align-items-start gap-3 mt-5">
              <h1 className="display-4 fw-bold text-dark">
                AI-Based Pregnancy Healthcare Assistant 
              </h1>
              <p className="lead text-dark">
                Your trusted companion for a healthier, happier pregnancy journey.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-12">
     
        </div>
      </div>

      <div className="row gy-2">
        <div className="col-4">
          <CategoryCard
            title={"AI Chat Assistant"}
            description={
              "Smart, evidence-based pregnancy support—anytime, anywhere."
            }
            action={"/ai-assistant"}
          />
        </div>
        <div className="col-4">
          <CategoryCard
            title={"Ultrasound Image detector"}
            description={
              "Advanced AI detection turning ultrasound scans into actionable insights."
            }
            action={"/ultrasound-detector"}
          />
        </div>
        <div className="col-4">
          <CategoryCard
            title={"Postpartum Care"}
            description={
              "Supporting mothers beyond birth with intelligent, reliable postpartum guidance.."
            }
            action={"/postpartum-care"}
          />
        </div>
      
        {/* <div className="col-4">
          <CategoryCard
            title={"AI Chat Assistant"}
            description={
              "Lorem Ipsum is a placeholder text used in design and publishing to visualize layouts without distracting from the content."
            }
          />
        </div> */}
      </div>
      <div className="row  d-flex justify-content-center gy-2">
          <div className="col-4">
          <CategoryCard
            title={"Risk Prediction"}
            description={
              "Advanced AI for identifying  risks and improving maternal outcomes.."
            }
            action={"/risk-prediction"}
          />
        </div>
        <div className="col-4">
          <CategoryCard
            title={"Mental Health Assessment"}
            description={
              "AI-powered insights to detect postpartum stress early and support better maternal care."
            }
            action={"/mental-health-assessment"}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
