document.getElementById('validationForm').addEventListener('submit', function(event) {
  event.preventDefault();


  const Password = document.getElementById('Password').value.trim();
  const ConfirmPassword = document.getElementById('ConfirmPassword').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message');

  if(Password === "" || ConfirmPassword === ""){
    showMessage("Password cannot be Empty.","Error");
     message.className = "error";
    return;
  }

  if(ConfirmPassword !==  Password){
     message.textContent = "Password do not match.";
      message.className = "error";
    return;
  }
  else{
    showMessage("Validation Successfull.","Success");

  }

   


  if (!isValidPhoneNumber(phone)) {
    message.textContent = "Invalid phone number. Must be exactly 10 digits.";
    message.className = "error";
    return;
  }

  if (!isValidEmail(email)) {
    message.textContent = "Invalid email address format.";
    message.className = "error";
    return;
  }

  message.textContent = "Validation successful!";
  message.className = "success";
});

function isValidPhoneNumber(phone) {
  return /^\d{10}$/.test(phone);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}