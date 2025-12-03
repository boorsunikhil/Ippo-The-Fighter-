
const doctors = [
  {
    "doctor_id": "D101",
    "name": "Dr. Sarah Miller",
    "specialization": "Internal Medicine",
    "department": "General Medicine",
    "contact_phone": "555-4001"
  },
  {
    "doctor_id": "D102",
    "name": "Dr. Ben Carter",
    "specialization": "Dermatology",
    "department": "Outpatient Clinic",
    "contact_phone": "555-4002"
  },
  {
    "doctor_id": "D103",
    "name": "Dr. Lena Sharma",
    "specialization": "Cardiologist",
    "department": "Cardiology",
    "contact_phone": "555-4003"
  },
  {
    "doctor_id": "D104",
    "name": "Dr. Alex Wang",
    "specialization": "Orthopedic Surgeon",
    "department": "Orthopedics",
    "contact_phone": "555-4004"
  },
  {
    "doctor_id": "D105",
    "name": "Dr. Hannah Lee",
    "specialization": "Pediatrics",
    "department": "Maternal & Child Health",
    "contact_phone": "555-4005"
  }
]
localStorage.setItem('doctorDtls', JSON.stringify(doctors));


const navitems = {
  Appointment: "appointment.html",
  Management: "management.html",
  Tests: "tests.html",
  Registration: "registration.html",
  Logout: "index.html",
  "logo-dash": "landingPage.html"
}
Object.entries(navitems).forEach(([id, href]) => {
  const element = document.getElementById(id);
  if (element) {
    element.addEventListener("click", function () {
      window.location.href = href;
    });
  }
});
let date=Date.now();
let dateobj=new Date(date);
let datestring=dateobj.toLocaleDateString();
const [month,day, year]=datestring.split("/");
datestring=`${year}-${day.padStart(2,0)}-${month.padStart(2,0)}`;
console.log(datestring);


let count=0;
let clicked=true;
document.getElementById("appointmentlistbtn").addEventListener("click",()=>{
  document.getElementById("todayAppointmentlist").innerHTML="";
  
   count=0;
  const data =JSON.parse(localStorage.getItem("appointments"));
if(clicked){
    data.forEach(data=>{
    if(data.date===datestring ){
    count++;
      const todayAppointmentlist=document.getElementById("todayAppointmentlist");
     
      todayAppointmentlist.innerHTML +=`<div class="appointmentDiv${count}" style="width:300px; border:1px solid black; margin:10px; padding:10px;display:inline-block; cursor:pointer;color:white; background-color:rgba(0,0,0,0.6);">
      <p><strong>Appointment ID:</strong> ${data.appointmentId}</p>
      <p><strong>Patient ID:</strong> ${data.patientId}</p>
      <p><strong>Doctor Name:</strong> ${data.doctorName}</p>
      <p><strong>Department:</strong> ${data.department}</p>
      <p><strong>Date:</strong> ${data.date}</p>
      <p><strong>Status:</strong> ${data.reason}</p>
      ${count}
      </div> `;
      
      document.getElementById("todayAppointmentlist").style.display="block";
    };
    clicked=false;
  });
}
  else if(clicked===false){
    document.getElementById("todayAppointmentlist").style.display="none";
    clicked=true;
  }
 
});