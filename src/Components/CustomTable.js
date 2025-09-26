import "../Styles/main.scss"
import { ActiveLeadIcon, FilterIcon } from "../Utilities/Icons";

const CustomTable = ({ data,title,btntext,isSearch=true,isFilter=true }) => {
  return (
    <div className="table-wrapper">
      <div className="table-header">
        <div className="title-container">
                     <img src={ActiveLeadIcon} alt="leadsIcon" className="ActiveLeadIcon"/> 

        <h3>{title}</h3>


        </div>
        <div className="table-rightcontainer">

     {isSearch&&   <div className="search">
          <input type="text" placeholder="Search..." />
        </div>}
        <button className="filter-btn">
          <img src={FilterIcon} alt="filter" className="filterIcon"/>
        </button>

        <button className="btn">{btntext}</button>
      </div>
        </div>


      <table>
        <thead>
          <tr>
            <th>S.NO</th>
            <th>Name</th>
            <th>Description</th>
            <th>Status</th>
            <th>Source</th>
            <th>Size</th>
            <th>Interest</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((lead, index) => (
            <tr key={lead.id}>
              <td>{index + 1}</td>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td className={lead.status.toLowerCase()}>{lead.status}</td>
              <td>{lead.source}</td>
              <td className="amount">{lead.size}</td>
              <td>{lead.interest}</td>
              <td>✏️ 👁️ 🗑️</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomTable;
