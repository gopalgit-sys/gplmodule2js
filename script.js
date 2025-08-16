// Prevent form  submitting
document.querySelector(".signup-form").addEventListener("submit", function(event) {
  event.preventDefault(); 

// Get the Values
const name = document.getElementById("Inputname").value.trim();
const email = document.getElementById("Inputemail").value.trim();
const password = document.getElementById("InputPassword1").value;
const confirmPassword = document.getElementById("InputPassword2").value;
const checkbox = document.getElementById("exampleCheck1");

//let email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Name validation
  if (name === "") {
    alert("Full name is required.");
    return;
    }

// Email validation
  if (!emailPattern.test(email)) {
   alert("Please enter a valid email address.");
    return;
    }

// Password validation
if (password.length < 8 || password.length > 20) {
    alert("Password must be between 8 and 20 characters.");
    return;
    }

// Confirm Password validation
  if (password !== confirmPassword) {
   alert("Passwords do not match.");
   return;
    }

// Checkbox validation
  if (!checkbox.checked) {
    alert("You must agree before submitting.");
    return;
    }

// If all validations pass
    alert("Signup successful!");
    
  });

