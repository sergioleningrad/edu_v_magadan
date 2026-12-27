document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.getElementById("register-form");
    const loginForm = document.getElementById("login-form");

    const registerMessage = document.getElementById("register-message");
    const loginMessage = document.getElementById("login-message");

    // Регистрация
    if (registerForm) {
        registerForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            registerMessage.textContent = "";

            const fioEl = document.getElementById("register-fio");
            const fio = fioEl.value.trim();
            const usernameEl = document.getElementById("register-username");
            const username = usernameEl.value.trim();
            const emailEl = document.getElementById("register-email");
            const email = emailEl.value.trim();
            const passwordEl = document.getElementById("register-password");
            const password = passwordEl.value;
            const passwordEl2 = document.getElementById("register-password2");
            const password2 = passwordEl2.value;

            
            let valid = true;
            emailEl.parentNode.classList.remove('invalid');
            passwordEl.parentNode.classList.remove('invalid');
            passwordEl2.parentNode.classList.remove('invalid');
            usernameEl.parentNode.classList.remove('invalid');
            fioEl.parentNode.classList.remove('invalid');            

            let errorEl;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (username.length < 2) {
                usernameEl.parentNode.classList.add('invalid'); 
        
                errorEl = usernameEl.parentNode?.querySelector('.error');
                errorEl.textContent = "Имя пользователя менее 2 символов";
                valid = false;
            }

            if (fio.length < 2) {
                fioEl.parentNode.classList.add('invalid'); 
        
                errorEl = fioEl.parentNode?.querySelector('.error');
                errorEl.textContent = "Заполните ФИО";
                valid = false;
            }

            if (password.length < 8) {
                passwordEl.parentNode.classList.add('invalid'); 
        
                errorEl = passwordEl.parentNode?.querySelector('.error');
                errorEl.textContent = "Пароль менее 8 символов";
                valid = false;
            }

            if (password2.length < 8) {
                passwordEl2.parentNode.classList.add('invalid'); 
        
                errorEl = passwordEl2.parentNode?.querySelector('.error');
                errorEl.textContent = "Пароль менее 8 символов";
                valid = false;
            }

            if (password2 !== password) {
                passwordEl2.parentNode.classList.add('invalid'); 
        
                errorEl = passwordEl2.parentNode?.querySelector('.error');
                errorEl.textContent = "Пароли не совпадают";
                valid = false;
            }
            
            if (!emailRegex.test(email)) {
                emailEl.parentNode.classList.add('invalid');
                errorEl = emailEl.parentNode?.querySelector('.error');
                errorEl.textContent = "Некорректный email";
                valid = false;
            }

            if (!valid) return;

            try {
                await registerUser({
                    username,
                    fio,
                    email,
                    password
                });

                registerMessage.textContent =
                    "Регистрация прошла успешно. Теперь войдите в аккаунт.";

                registerForm.reset();

            } catch (error) {
                registerMessage.textContent =
                    `Ошибка регистрации: ${error.message}`;
            }
        });
    }

    // Вход
    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            loginMessage.textContent = "";

            const emailEl = document.getElementById("login-email");
            const passwordEl = document.getElementById("login-password");
            const email = emailEl.value.trim();
            const password = passwordEl.value;
            let valid = true;
            emailEl.parentNode.classList.remove('invalid');
            passwordEl.parentNode.classList.remove('invalid');

            let errorEl;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (password.length < 8) {
                passwordEl.parentNode.classList.add('invalid'); 
        
                errorEl = passwordEl.parentNode?.querySelector('.error');
                errorEl.textContent = "Пароль менее 8 символов";
                valid = false;
            }
            
            if (!emailRegex.test(email)) {
                emailEl.parentNode.classList.add('invalid');
                errorEl = emailEl.parentNode?.querySelector('.error');
                errorEl.textContent = "Некорректный email";
                valid = false;
            }

            if (!valid) return;

            try {
                loginMessage.textContent = "Идет авторизация..."; 
                await loginUser(email, password);

                loginMessage.textContent = "Вход выполнен успешно.";                

                const profilePage = document.getElementById("profile-section");
                if (profilePage) {
                    loginForm.reset();
                    setTimeout(() => {window.location.href = "profile.html"}, 600);
                }

                const checkoutPage = document.getElementById("checkout-section");
                if (checkoutPage) checkToken();

            } catch (error) {
                loginForm.reset();
                loginMessage.textContent =
                    `Ошибка входа: ${error.message}`;
            }
        });
    }
});