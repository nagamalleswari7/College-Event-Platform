import { useEffect,useState } from "react";

export default function Events(){

const [events,setEvents]=useState([]);

useEffect(()=>{

fetch("http://localhost:5000/api/events")
.then(res=>res.json())
.then(data=>setEvents(data));

},[]);

return(

<div className="container">

<h3 className="mb-4">📅 Manage Events</h3>

<table className="table table-bordered">

<thead>

<tr>
<th>Event</th>
<th>Date</th>
<th>Location</th>
</tr>

</thead>

<tbody>

{events.map(e=>(
<tr key={e._id}>
<td>{e.title}</td>
<td>{e.date}</td>
<td>{e.location}</td>
</tr>
))}

</tbody>

</table>

</div>

);

}