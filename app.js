const authModal = document.getElementById('authModal');
const loginBtn = document.getElementById('loginBtn');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const modalClose = document.querySelector('.modal-close');

loginBtn.addEventListener('click', () => {
    authModal.style.display = 'block';
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
});

modalClose.addEventListener('click', () => {
    authModal.style.display = 'none';
});

showSignup.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.remove('active');
    signupForm.classList.add('active');
});

showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
});
window.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.style.display = 'none';
    }
});