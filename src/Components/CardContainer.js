import CustomButton from "./CustomButton";
import "../Styles/main.scss";
import NoDataFound from "./NoDataFound";

const CardContainer = ({ headertext, btntext, children, isNodata = false }) => {
  return (
    <>
      <section>
        <div className="card-container">
          <div
            className={"header-section"}
            style={{ padding: btntext ? "5px 18px" : "10px" }}
          >
            <h3>{headertext}</h3>
            {btntext && <CustomButton btntext={btntext} istransparant />}
          </div>
          <div className="children-section">
            {isNodata ? <NoDataFound /> : children}
          </div>
        </div>
      </section>
    </>
  );
};
export default CardContainer;
