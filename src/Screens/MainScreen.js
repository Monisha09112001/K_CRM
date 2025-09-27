import Navbar from "../Layouts/Navbar";
import SideBer from "../Layouts/SideBar";
import "../Styles/main.scss";
import Leads from "./Leads";
import { useState } from "react";
import ViewLead from "./ViewLead";

const MainScreen = () => {
  const [view, setView] = useState(false);

  console.log(view, "view");

  return (
    <>
      <div className="container">
        <SideBer />
        <main className="content">
          <Navbar />

          <div className="mainContainer">
            {view ? (
              <ViewLead setView={() => setView(!view)} view={view}/>
            ) : (
              <Leads setView={() => setView(!view)} view={view} />
            )}
          </div>
        </main>
      </div>
    </>
  );
};
export default MainScreen;
