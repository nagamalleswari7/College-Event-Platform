import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

export default function Analytics(){

const data = {
labels: ["Hackathon", "Dance", "Workshop"],
datasets: [
{
label: "Registrations",
data: [120, 80, 50],
backgroundColor: "rgba(54, 162, 235, 0.6)"
}
]
};

const options = {
responsive: true,
plugins: {
legend: { position: "top" },
title: {
display: true,
text: "Event Registrations"
}
}
};

return (

<div className="container mt-4">

<h3 className="mb-4">📊 Event Analytics</h3>

<Bar data={data} options={options} />

</div>

);

}