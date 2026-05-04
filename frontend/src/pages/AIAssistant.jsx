import ChatUI from "../components/ChatUI";
import Header from "../components/Header";

const AIAssistant = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <Header />
        </div>
      </div>

      <div className="row justify-content-center">
         <div className="col-10">
          <ChatUI />
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
