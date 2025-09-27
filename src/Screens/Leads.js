import CustomTable from "../Components/CustomTable";
import "../Styles/main.scss";

const Leads = ({ setView, view }) => {
  const leadsHeader = [
    "Name",
    "Description",
    "Status",
    "Source",
    "Size",
    "Interest",
    "Actions",
  ];
  // Sample Leads Data (array of objects)
  const leadsData = [
    {
      id: 1,
      name: "Nakul",
      email: "nakul@gmail.com",
      status: "Open",
      source: "Organic",
      size: "-$250.00",
      interest: "-------",
    },
    {
      id: 2,
      name: "Raj",
      email: "raj@gmail.com",
      status: "Close",
      source: "Organic",
      size: "-$250.00",
      interest: "-------",
    },
    {
      id: 3,
      name: "Pradeep",
      email: "pradeep@gmail.com",
      status: "Close",
      source: "Organic",
      size: "-$250.00",
      interest: "-------",
    },
    {
      id: 4,
      name: "Deepthi",
      email: "deepthi@gmail.com",
      status: "Open",
      source: "Organic",
      size: "-$250.00",
      interest: "-------",
    },
    {
      id: 5,
      name: "Sonu",
      email: "sonu@gmail.com",
      status: "Open",
      source: "Organic",
      size: "-$250.00",
      interest: "-------",
    },
  ];

  const onPressView = () => {
    setView(!view);
  };

  return (
    <>
    <h3>Leads</h3>
      {/* Cards */}
      <div className="cards">
        <div className="card">
          <div className="title">New Leads</div>
          <div className="number">70268</div>
          <div className="trend">+12.17%</div>
        </div>
        <div className="card">
          <div className="title">Total Closed</div>
          <div className="number">70268</div>
          <div className="trend">+12.17%</div>
        </div>
        <div className="card">
          <div className="title">New Leads</div>
          <div className="number">70268</div>
          <div className="trend">+12.17%</div>
        </div>
        <div className="card">
          <div className="title">Losts</div>
          <div className="number">70268</div>
          <div className="trend" style={{ color: "red" }}>
            -0.05%
          </div>
        </div>
        <div className="card">
          <div className="title">Follow Up</div>
          <div className="number">70268</div>
          <div className="trend">+12.17%</div>
        </div>
      </div>

      {/* Pass data as props */}
      <CustomTable
        headerData={leadsHeader}
        data={leadsData}
        title="All Leads"
        btntext="Add Leads"
        onPressView={() => onPressView()}
      />
    </>
  );
};

export default Leads;
