import { useState } from "react";

export default function CreateEvent(){

const [form,setForm]=useState({
 title:"",
 date:"",
 location:""
});

const submit = async ()=>{

 await fetch("http://localhost:5000/api/events/create",{
  method:"POST",
  headers:{
    "Content-Type":"application/json"
  },
  body:JSON.stringify(form)
 });

 alert("Event Created ✅");
};

return(
<div className="card p-3 mb-3 shadow">
<h4>Create Event (Admin)</h4>

<input
 className="form-control mb-2"
 placeholder="Title"
 onChange={e=>setForm({...form,title:e.target.value})}
/>

<input
 className="form-control mb-2"
 placeholder="Date"
 onChange={e=>setForm({...form,date:e.target.value})}
/>

<input
 className="form-control mb-2"
 placeholder="Location"
 onChange={e=>setForm({...form,location:e.target.value})}
/>

<button className="btn btn-success" onClick={submit}>
 Create Event
</button>

</div>
);
}