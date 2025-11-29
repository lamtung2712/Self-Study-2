var loginForm = document.getElementById('loginForm');
var usernameInput = document.getElementById('username');
var passwordInput = document.getElementById('password');

var usernameError = document.getElementById('usernameError');
var passwordError = document.getElementById('passwordError');
var loginError = document.getElementById('loginError');
var welcomeMessage = document.getElementById('welcomeMessage');

loginForm.addEventListener('submit', function (event) {
  event.preventDefault();

  usernameError.innerHTML = '';
  passwordError.innerHTML = '';
  loginError.innerHTML = '';
  welcomeMessage.innerHTML = '';
  usernameInput.classList.remove('error-input');
  passwordInput.classList.remove('error-input');

  var username = usernameInput.value.trim();
  var password = passwordInput.value;

  var isValid = true;

  if (username === '') {
    usernameError.innerHTML = 'Must not be empty';
    usernameInput.classList.add('error-input');
    isValid = false;
  }


  if (password.length < 6) {
    passwordError.innerHTML = 'Must have at least 6 characters.';
    passwordInput.classList.add('error-input');
    isValid = false;
  }

  if (!isValid) {
    usernameInput.value = '';
    passwordInput.value = '';
    loginError.innerHTML = 'Invalid credentials. Please try again.';
    usernameInput.focus();
    return;
  }

  welcomeMessage.innerHTML = 'Welcome, ' + username + '!';
});
