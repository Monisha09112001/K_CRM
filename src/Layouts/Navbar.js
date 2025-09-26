import Leads from "../Screens/Leads";
import {
  ArrowDownIcon,
  chartIcon,
  FindIcon,
  Notification,
  SideBarCloseIcon,
  UserIcon,
} from "../Utilities/Icons";

const Navbar = () => {
  return (
    <>
      <div className="navbar">
        <div className="search-container">
          <img src={SideBarCloseIcon} alt="logo" />
          <div className="search-box">
            <input type="text" placeholder="Search" />
          </div>
        </div>

        <div className="left-container">
          <div className="nav-chart">
            <img src={chartIcon} alt="chartIcon" className="chartIcon" />
           <div className="trditional-crmcontaier">
            <p>Traditional CRM </p>
<img src={ArrowDownIcon} alt="arrowup" className="arrowdown"/>
           </div>
          </div>

          <div className="actions">
            <img src={FindIcon} alt="FindIcon" className="FindIcon" />
            <img
              src={Notification}
              alt="Notification"
              className="Notification"
            />

            <img src={UserIcon} alt="UserIcon" className="UserIcon" />
          </div>
        </div>
      </div>
    </>
  );
};
export default Navbar;
