const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const accountNumber = document.getElementById("account").value;
  const pin = document.getElementById("pin").value;

  // Temporary login credentials
  const correctAccount = "123456789";
  const correctPin = "1234";

  if (accountNumber === correctAccount && pin === correctPin) {
    // alert("Login successful!");
    localStorage.setItem("loggedInAccount", accountNumber);

    window.location.href = "dashboard.html";
  } else {
    alert("Invalid account number or PIN.");
  }
});
