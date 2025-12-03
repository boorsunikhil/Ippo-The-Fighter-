const navItems = {
    Appointment: "appointment.html",
    Management: "management.html",
    Tests: "tests.html",
    Registration: "registration.html",
    Logout: "index.html",
    "logo-dash": "landingPage.html"
};
Object.entries(navItems).forEach(([id, href]) => {
    const element = document.getElementById(id);
    if (element) {
        element.addEventListener("click", () => {
            window.location.href = href;
        });
    }
});

// --- 1. Doctor Management Logic ---

// Get doctors from localStorage or initialize an empty array
let doctors = JSON.parse(localStorage.getItem('doctorDtls')) || [];

const addDoctorForm = document.getElementById('add-doctor-form');
const doctorList = document.getElementById('doctor-list');

// Function to save the doctors array to localStorage
const saveDoctors = () => {
    localStorage.setItem('doctorDtls', JSON.stringify(doctors));
};

// Function to render the doctor list
const renderDoctorList = () => {
    doctorList.innerHTML = '';
    doctors.forEach(doctor => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${doctor.doctor_id}</strong> - ${doctor.name} (${doctor.specialization})</span>
            <button onclick="removeDoctor('${doctor.doctor_id}')">Remove</button>
        `;
        doctorList.appendChild(li);
    });
};

// Function to add a new doctor
const addDoctor = (e) => {
    e.preventDefault();
    const doctor_id = document.getElementById('doc-id').value.trim();
    const name = document.getElementById('doc-name').value.trim();
    const specialization = document.getElementById('doc-specialty').value.trim();

    // Check if ID already exists
    if (doctors.some(doc => doc.doctor_id === doctor_id)) {
        alert('Doctor ID already exists!');
        return;
    }

    const newDoctor = { doctor_id, name, specialization };
    doctors.push(newDoctor);
    saveDoctors();
    renderDoctorList();

    // Clear the form
    addDoctorForm.reset();
};

// Function to remove a doctor
const removeDoctor = (id) => {
    doctors = doctors.filter(doctor => doctor.doctor_id !== id);
    saveDoctors();
    renderDoctorList();
};

// Event listener for adding a doctor
addDoctorForm.addEventListener('submit', addDoctor);

// Initial rendering of the doctor list
document.addEventListener('DOMContentLoaded', renderDoctorList);


// --- 2. Bed Availability Logic ---

// Initialize or get bed stats from localStorage (if you have a dedicated key, use it. Otherwise, we simulate)
let bedStats = JSON.parse(localStorage.getItem('bedStatus')) || {
    total: 100,
    occupied: 0,
};

const totalBedsEl = document.getElementById('total-beds');
const occupiedBedsEl = document.getElementById('occupied-beds');
const availableBedsEl = document.getElementById('available-beds');
const bedChangeAmountInput = document.getElementById('bed-change-amount');

// Function to update the DOM elements for bed stats
const updateBedDisplay = () => {
    bedStats.available = bedStats.total - bedStats.occupied;

    totalBedsEl.textContent = bedStats.total;
    occupiedBedsEl.textContent = bedStats.occupied;
    availableBedsEl.textContent = bedStats.available;

    // Save to local storage
    localStorage.setItem('bedStatus', JSON.stringify(bedStats));
};

// Function to change the bed status (1 for occupy, -1 for vacate)
const changeBedStatus = (type) => {
    const amount = parseInt(bedChangeAmountInput.value, 10);
    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid number of beds.");
        return;
    }

    if (type === 1) { // Occupy
        if (bedStats.occupied + amount > bedStats.total) {
            alert(`Cannot occupy ${amount} beds. Only ${bedStats.total - bedStats.occupied} beds available.`);
            return;
        }
        bedStats.occupied += amount;
        alert(`${amount} beds occupied.`);
    } else if (type === -1) { // Vacate
        if (bedStats.occupied - amount < 0) {
            alert(`Cannot vacate ${amount} beds. Only ${bedStats.occupied} beds are currently occupied.`);
            return;
        }
        bedStats.occupied -= amount;
        alert(`${amount} beds vacated.`);
    }

    updateBedDisplay();
    bedChangeAmountInput.value = ''; // Clear input after update
};

// Initial display of bed stats
document.addEventListener('DOMContentLoaded', updateBedDisplay);