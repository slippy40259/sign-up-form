const password = document.querySelector("#password");
const confirmPass = document.querySelector("#confirm-password");

confirmPass.addEventListener('change', (e) => {
    if (e.target.value != password.value) {
        e.target.setCustomValidity("Password's not matching");
    }
})