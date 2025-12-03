const appointment = document.getElementById("Appointment");
const management = document.getElementById("Management");
const tests = document.getElementById("Tests");
const registration = document.getElementById("Registration");
const logout = document.getElementById("Logout");
const body=document.getElementById("main-body");
const todayappointment=document.getElementById("appointmentlistbtn");
const dashboard=document.getElementById("logo-dash");
  dashboard.addEventListener("click",()=>{
    window.location.href="landingPage.html";
  });
  
registration.addEventListener("click",()=>{
    window.location.href="registration.html";
});

appointment.addEventListener("click",()=>{
    window.location.href="appointment.html";
});
tests.addEventListener("click",()=>{
    window.location.href="tests.html";
});
management.addEventListener("click",()=>{
    window.location.href="management.html";
});
logout.addEventListener("click",()=>{
    window.location.href="index.html";
});
const fullname = document.getElementById("fullName");
const email = document.getElementById("email");
const dateofbirth = document.getElementById("dateofbirth");
const gender = document.getElementById("gender");
const maritalStatus = document.getElementById("marital-status");
const phonenumber = document.getElementById("phone-number");
const address = document.getElementById("address");
const registrationbtn = document.getElementById("registrationbtn");

registrationbtn.addEventListener("click", function () {
  let arraydetailstore = JSON.parse(localStorage.getItem("patientDetails")) || [];
  if (fullname.value === " " || email.value === "" || dateofbirth.value === "" || gender.value === "" || maritalStatus.value === "" || phonenumber.value === "" || address.value === "") {
    alert("Please fill all the fields to register");
  }
  else {
    let detailobj = {
      patientId: "p10"+( arraydetailstore.length + 1),
      fullname: fullname.value,
      email: email.value,
      dateofbirth: dateofbirth.value,
      gender: gender.value,
      maritalStatus: maritalStatus.value,
      phonenumber: phonenumber.value,
      address: address.value
    }
    
    alert(`Registration Successful!... patient ID : p10${ arraydetailstore.length + 1}` );
    arraydetailstore.push(detailobj);
    localStorage.setItem('patientDetails', JSON.stringify(arraydetailstore));
    window.location.href = "landingPage.html";
  }
});

function validPhone(event) {
    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace', 'ArrowLeft', 'ArrowRight'];
    if(!allowedKeys.includes(event.key) || event.target.value.length >= 10 || (event.target.value.length === 0 && ['0', '1', '2', '3', '4', '5'].includes(event.key))) {
        event.preventDefault();
    }
}

   

