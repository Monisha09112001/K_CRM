import Navbar from "../Layouts/Navbar"
import SideBer from "../Layouts/SideBar"
import "../Styles/main.scss"
import Leads from "./Leads"

const MainScreen = ()=>
{
    return<>
     <div className="container">
<SideBer/>
     <main className="content">

    
<Navbar/>

<div className="mainContainer">
<Leads/>

</div>
     </main>





     </div>

    </>
}
export default MainScreen