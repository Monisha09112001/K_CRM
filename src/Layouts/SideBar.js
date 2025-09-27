import "../Styles/main.scss";
import {
  ActiveLeadIcon,
  callsIcon,
  contactsIcon,
  dashboardIcon,
  documentsIcon,
  leadsIcon,
  logo,
  LogoutIcon,
  meetingIcon,
  projectsIcon,
  SideBarCloseIcon,
} from "../Utilities/Icons";

const SideBer = () => {
  return (
    <>
      <aside className="sidebar">
        <div className="logo">
          <img src={logo} alt="logo" />
          <img src={LogoutIcon} alt="LogoutIcon" />
        </div>

        <div className="menu">
          <div className="menu-item">
            <img src={dashboardIcon} alt="dashboardIcon" /> Dashboard
          </div>
          <div className="menu-item active">
            <img src={ActiveLeadIcon} alt="leadsIcon" />
            <p>Leads</p>
          </div>
          <div className="menu-item">
            <img src={contactsIcon} alt="contactsIcon" /> Contacts
          </div>
          <div className="menu-item">
            <img src={leadsIcon} alt="leadsIcon" /> Accounts
          </div>
          <div className="menu-item">
            <img src={leadsIcon} alt="leadsIcon" /> Deals
          </div>
          <div className="menu-item">
            <img src={callsIcon} alt="callsIcon" /> Calls
          </div>
          <div className="menu-item">
            <img src={projectsIcon} alt="tasksicon" /> Tasks
          </div>
          <div className="menu-item">
            <img src={meetingIcon} alt="meetingIcon" /> Meetings
          </div>
          <div className="menu-item">
            <img src={documentsIcon} alt="documentsIcon" /> Documents
          </div>
          <div className="menu-item">
            <img src={projectsIcon} alt="projectsIcon" /> Projects
          </div>
        </div>
      </aside>
    </>
  );
};
export default SideBer;
