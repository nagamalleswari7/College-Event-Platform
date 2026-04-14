import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Analytics from "./pages/Analytics";
import Scanner from "./pages/Scanner";
import CreateEvent from "./pages/CreateEvent";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<AdminLayout />}>

<Route index element={
<>
{localStorage.getItem("role") === "organizer" && <CreateEvent/>}
<Dashboard/>
</>
} />

<Route path="events" element={<Events />} />

<Route path="analytics" element={<Analytics />} />

<Route path="scanner" element={<Scanner />} />

</Route>

</Routes>

</BrowserRouter>

);

}

export default App;