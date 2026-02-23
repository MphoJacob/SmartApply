function openLogin() {
  document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

function handleGoogleLogin(response) {
  console.log("Google JWT:", response.credential);

  // MVP behaviour
  alert("Login successful!");
  closeLogin();

  // Later:
  // - Send token to backend
  // - Create user session
  // - Redirect to dashboard
}