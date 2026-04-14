import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function Scanner(){

useEffect(()=>{

const scanner = new Html5QrcodeScanner(
 "reader",
 { fps:10, qrbox:250 }
);

scanner.render(
 (decodedText)=>{
   console.log("QR SCANNED:", decodedText);
   alert("Attendance Marked: " + decodedText);
 },
 (error)=>{
   // ignore scan errors
 }
);

return ()=>{
 scanner.clear().catch(()=>{});
};

},[]);

return(
<div>
<h4 className="mb-3">📷 Live QR Attendance Scanner</h4>

<div className="card p-4 shadow-lg">
<div id="reader"></div>
</div>

</div>
);
}