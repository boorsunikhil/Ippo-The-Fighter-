

let username = document.getElementById("username");
let password = document.getElementById("password");
const nstar = document.getElementById("nstar");
const pstar = document.getElementById("pstar");
const signinbtn = document.getElementById("signinbtn");
const registerbtn = document.getElementById("registerbtn");



let passwordvalidation=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&'*(),.?/]).{8,32}$/;




registerbtn.addEventListener("click", function() {
    document.getElementById("main-div").innerHTML = `
        <div class="logo">
            <img src="logo.png" alt="Ippo the fighter" id="ippo-image">
            <h1 style="font-size: 40px">Welcome to <span style="font-size: 60px;">IPPO</span> the fighter</h1>
        </div>
        <div id="input-page">
            <div id="input-box">
                <h4 id="h4username" style="display: inline;color: rgb(87, 84, 84);">Username : <span id="nstar" style="display: none;color:red;">* required</span></h4>
                <input type="text" placeholder="Please Enter Username" id="username">
                
                <h4 id="h4password" style="display:inline ;color: rgb(78, 78, 78);">Password : <span id="pstar" style="display: none;color:red;">* required</span></h4>
                <input type="password" placeholder="Please Enter Password" id="password"><br>
                
                <h4 id="h4dob" style="display:inline ;color: rgb(78, 78, 78);">Date of Birth : <span id="dobstar" style="display: none;color:red;">* required</span></h4>
                <input type="date" min="1980-01-01" max="2005-12-30" placeholder="Please Enter Password" id="dob"><br>
            </div>
            <button type="button" id="registration" onclick="registerUser()">Register</button>
            
            <button type="button" id="backtologin" onclick="window.location.reload()">Back to Login</button>
        </div>`;
         document.getElementById("input-page").style.height = "490px";
});

function registerUser() {

     passwordvalidation=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&'*(),.?/]).{8,32}$/;
    const newUsername = document.getElementById("username");
    const newPassword = document.getElementById("password");
    const dob = document.getElementById("dob");
    const nstar = document.getElementById("nstar");
    const pstar = document.getElementById("pstar");
    const dobstar = document.getElementById("dobstar");


    let isFormValid = true;

 
    [nstar, pstar, dobstar].forEach(el => el.style.display = "none");
    [newUsername, newPassword, dob].forEach(el => el.style.border = "1px solid black");
   

    if (newUsername.value === "") {
        nstar.style.display = "inline";
        newUsername.style.border = "1px solid red";
        isFormValid = false;
    }
    if (newPassword.value === "") {
        pstar.style.display = "inline";
        newPassword.style.border = "1px solid red";
        isFormValid = false;
    }
    if (dob.value === "") {
        dobstar.style.display = "inline";
        dob.style.border = "1px solid red";
        isFormValid = false;
    }

    if (isFormValid) {
        if(passwordvalidation.test(newPassword.value) ){

            
            let arraydetailstore = JSON.parse(localStorage.getItem("loginDta")) || [];
            let userExists = arraydetailstore.some(user => 
                user.username === newUsername.value && user.password === newPassword.value
            );
            
            if (userExists) {
                alert("User already exists with this username and password.");
            } else {
                
                const newId = arraydetailstore.length + 1;

                const registered = {
                    id: newId ,
                    username: newUsername.value,
                    password: newPassword.value,
                    dob: dob.value,
                }
                
                arraydetailstore.push(registered);
                localStorage.setItem('loginDta', JSON.stringify(arraydetailstore));
                
                alert("Registration successful! You can now sign in.");
                window.location.reload()
            }
        }
        else{
            alert("password must contain atleast one capital,one small,one number,one special character and 8-32 length")
        }
    }
};


signinbtn.addEventListener("click", function() {
 
    if (username.value === "" || password.value === "") {
        alert("Please enter both username and password to sign in.");
        return; 
    }

    let data = JSON.parse(localStorage.getItem("loginDta")) || [];
    let isAuthenticated = false;

    for (let i = 0; i < data.length; i++) {
        if (data[i].username === username.value && data[i].password === password.value) {
            isAuthenticated = true;
            break; 
        }
    }

    if (isAuthenticated) {
        window.location.href = "landingPage.html";
    } else {
        alert("Incorrect username or password. Please register if you don't have an account.");
    }
});



username.addEventListener("blur", function() {
   if (username.value === "") {
        nstar.style.display = "inline";
        username.style.border = "1px solid red";
    } else {
        nstar.style.display = "none";
        username.style.border = "1px solid black";
    }
});

password.addEventListener("blur", function() {
   if (password.value === "") {
        pstar.style.display = "inline";
        password.style.border = "1px solid red";
    } else {
        pstar.style.display = "none";
        password.style.border = "1px solid black";
    }
});

