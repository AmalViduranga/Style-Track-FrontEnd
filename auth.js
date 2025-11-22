// Handle login page
function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = document.getElementById("role").value;

  const error = document.getElementById("loginError");
  error.textContent = "";

  // Simple mock check: any non-empty username/password is accepted
  if (username === "" || password === "") {
    error.textContent = "Please enter username and password.";
    return false;
  }

  // Save role and username
  localStorage.setItem("userRole", role);
  localStorage.setItem("username", username);

  window.location.href = "dashboard.html";
  return false;
}

window.addEventListener("DOMContentLoaded", () => {
  const role = getUserRole();
  if (role) {
    // If already logged in, go to dashboard
    // comment this line if you want to always show login
    // window.location.href = "dashboard.html";
  }
});
