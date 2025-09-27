import "../Styles/main.scss";

const CustomButton = ({ btntext, istransparant = false, onclick=()=>{}}) => {
  return (
    <>
      {istransparant ? (
        <button className="transparant-btn" onClick={onclick}>{btntext}</button>
      ) : (
        <button className="btn" onClick={onclick}>{btntext}</button>
      )}
    </>
  );
};

export default CustomButton;
