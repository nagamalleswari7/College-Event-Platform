import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {

return(

<div style={{display:"flex"}}>

{/* Sidebar */}

<div style={{
width:"200px",
background:"#111",
color:"white",
height:"100vh",
padding:"20px"
}}>

<h3>Admin</h3>

<Link to="/" className="btn btn-dark w-100 mb-2">Dashboard</Link>
<Link to="/events" className="btn btn-dark w-100 mb-2">Events</Link>
<Link to="/analytics" className="btn btn-dark w-100 mb-2">Analytics</Link>
<Link to="/scanner" className="btn btn-dark w-100 mb-2">Scanner</Link>
</div>

{/* Main Content */}

<div style={{flex:1,padding:"20px"}}>

<Outlet />

</div>

</div>

);

}