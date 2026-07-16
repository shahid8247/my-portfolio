let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%";
let captcha = "";

for (let i = 0; i < 6; i++) {
    captcha += chars[Math.floor(Math.random() * chars.length)];
}

document.getElementById("captcha").innerText = captcha;

function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;
    let userCaptcha = document.getElementById("userCaptcha").value;

    if (!name || !email || !password || !confirm || !userCaptcha) {
        alert("Please fill all fields");
        return false;
    }

    if (password !== confirm) {
        alert("Passwords do not match");
        return false;
    }

    if (userCaptcha !== captcha) {
        alert("Wrong Captcha");
        return false;
    }

    alert("Registration Successful!");
    return false;
}