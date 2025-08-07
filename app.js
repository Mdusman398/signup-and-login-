let users = JSON.parse(localStorage.getItem("usersdata")) || [];

function signupfnc() {
  let signupName = document.getElementById("signupName").value;
  let signupEmail = document.getElementById("signupEmail").value;
  let signupPassword = document.getElementById("signupPassword").value;

  if (signupName !== "" && signupEmail !== "" && signupPassword !== "") {
    for (let i = 0; i < users.length; i++) {
      if (signupEmail === users[i].signupEmail) {
        alert("Email already exists");
        return;
      }
    }

    let user = {
      signupName: signupName,
      signupEmail: signupEmail,
      signupPassword: signupPassword
    };

    users.push(user);
    localStorage.setItem("usersdata", JSON.stringify(users));

    window.location.href= "login.html";
    alert("Signup successful");
  } else {
    alert("Please fill all fields");
  }
}



function loginfnc() {
  let loginEmail = document.getElementById("email").value;
  let loginPassword = document.getElementById("password").value;
  let isCorrect = false;
  for (let i = 0; i < users.length; i++) {
    if (
      loginEmail === users[i].signupEmail &&
      loginPassword === users[i].signupPassword
    ) {
      isCorrect = true;
      break;
    }
  }

  if (isCorrect) {
    alert("Login Successfully");
    window.location.href = "home.html";
  } else {
    alert("Invalid Email or Password");
  }
}


function loginDetails () {
 for(let i = 0; i <users.length; i++){
  if(loginEmail === users[i].signupEmail && loginPassword === users[i].signupPassword){
    document.write(users);
  }
 }

}


