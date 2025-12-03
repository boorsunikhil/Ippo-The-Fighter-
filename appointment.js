const navItems = {
    Appointment: "appointment.html",
    Management: "management.html",
    Tests: "tests.html",
    Registration: "registration.html",
    Logout: "index.html",
    Landing: "landingPage.html"
};
Object.entries(navItems).forEach(([id, href]) => {
    const element = document.getElementById(id);
    if (element) {
        element.addEventListener("click", () => {
            window.location.href = href;
        });
    }
});
document.getElementById("logo-dash").addEventListener("click", () => {
    window.location.href = "landingPage.html";
});

// setting min date for appointment date input

const milliseconds = Date.now();
const dateObject = new Date(milliseconds);
const dateString = dateObject.toLocaleDateString();
document.addEventListener("DOMContentLoaded", () => {
    const dateInput = document.getElementById("appointment-date");
    const [month, day, year] = dateString.split("/");
    const formattedDate = `${year}-${day.padStart(2, '0')}-${month.padStart(2, '0')}`;
    dateInput.min = formattedDate;
});
// fetching patient details based on patient ID input
const patientIdInput = document.getElementById("patientId");
const patientDetailsDiv = document.getElementById("appointmentPatientDetails");
patientIdInput.addEventListener("input", () => {
    scheduleButton.disabled = patientIdInput.value.trim() === "";
    let data = localStorage.getItem("patientDetails") ? JSON.parse(localStorage.getItem("patientDetails")) : [];
    let patient = data.find(p => p.patientId === patientIdInput.value.trim());
    patientDetailsDiv.innerHTML = "";
    const label1 = document.createElement("label");
    const label2 = document.createElement("label");
    const label3 = document.createElement("label");
    const label4 = document.createElement("label");
    const input1 = document.createElement("input");
    const input2 = document.createElement("input");
    const input3 = document.createElement("input");
    const input4 = document.createElement("input");
    if (patient) {
        // Full Name
        label1.textContent = `Patient Name:`;
        label1.style.fontWeight = "bold";
        label1.htmlFor = "patientName";
        patientDetailsDiv.appendChild(label1);
        input1.type = "text";
        input1.id = "patientName";
        input1.name = "patientName";
        input1.disabled = true;
        input1.value = patient.fullname;
        patientDetailsDiv.appendChild(input1);
        // DOB
        label2.textContent = `Date of Birth: `;
        label3.htmlFor = "patientDOB";
        patientDetailsDiv.appendChild(label2);
        input2.type = "text";
        input2.id = "patientDOB";
        input2.name = "patientDOB";
        input2.disabled = true;
        input2.value = patient.dateofbirth;
        patientDetailsDiv.appendChild(input2);
        // Contact Number
        label3.textContent = `Contact: `;
        label3.htmlFor = "patientContact";
        patientDetailsDiv.appendChild(label3);
        input3.type = "text";
        input3.id = "patientContact";
        input3.name = "patientContact";
        input3.disabled = true;
        input3.value = patient.phonenumber;
        patientDetailsDiv.appendChild(input3);
        // Address
        label4.textContent = `Address:`;
        label4.htmlFor = "patientAddress";
        patientDetailsDiv.appendChild(label4);
        input4.type = "text";
        input4.id = "patientAddress";
        input4.name = "patientAddress";
        input4.disabled = true;
        input4.value = patient.address;
        patientDetailsDiv.appendChild(input4);
    } else {
        if(patientIdInput.value.length>3){
            label1.textContent = "No patient found with the given ID.";
            patientDetailsDiv.appendChild(label1);
        }
        };

    });
    const selectDepartment = document.getElementById("department");
    document.addEventListener("DOMContentLoaded", function () {
        let optiondata = JSON.parse(localStorage.getItem("doctorDtls")) || [];
        
        optiondata.forEach(speciality => {
            let option = document.createElement("option");
            option.value = speciality.specialization;
            option.textContent = speciality.specialization;
            selectDepartment.appendChild(option);
        });
    });
// populating doctor names based on selected department
document.getElementById("department").addEventListener("change", function () {
    const selectedDept = this.value;
    const doctorSelect = document.getElementById("doctor-name");
    let doctorsData = localStorage.getItem("doctorDtls") ? JSON.parse(localStorage.getItem("doctorDtls")) : [];
    let filteredDoctors = doctorsData.filter(doc => doc.specialization === selectedDept);
    filteredDoctors.forEach(doctor => {
        document.getElementById("doctor-name").innerHTML = "";
        let option = document.createElement("option");
        option.value = doctor.name;
        option.textContent = doctor.name;
        doctorSelect.appendChild(option);
    });

});
// scheduling appointment on button click
const scheduleButton = document.getElementById("ScheduleBtn");
scheduleButton.addEventListener("click", () => {
    const department = document.getElementById("department").value;
    const date = document.getElementById("appointment-date").value;
    const doctorName = document.getElementById("doctor-name").value;
    const patientId = document.getElementById("patientId").value.trim();
    const reason = document.getElementById("reason").value;
    if (!department || !date || !doctorName || !patientId || !reason) {
        alert("Please fill in all fields before scheduling an appointment.");
        return;
    }
    else {

        console.log("Appointment Date:", dateString);
        let appointments = localStorage.getItem("appointments") ? JSON.parse(localStorage.getItem("appointments")) : [];
        appointments = appointments.filter(apt => apt.date === date && apt.doctorName === doctorName);
        if (appointments.length > 5) {
            alert("The selected doctor is fully booked on this date. Please choose another date or doctor.");
            return;
        }
        else {
            // Schedule the appointment creating object and storing in localStorage
            appointments = localStorage.getItem("appointments") ? JSON.parse(localStorage.getItem("appointments")) : [];
            const newAppointment = {
                tokenId: appointments.length + 1,
                appointmentId: `APT-${dateString.replace(/\//g, '')}-${appointments.length + 1}`,
                patientId: patientId,
                department: department,
                doctorName: doctorName,
                date: date,
                reason: reason
            };
            appointments.push(newAppointment);
            localStorage.setItem("appointments", JSON.stringify(appointments));
            alert("Appointment scheduled successfully! TokenID: " + newAppointment.tokenId + ", AppointmentID: " + newAppointment.appointmentId);
        }
    }
});
