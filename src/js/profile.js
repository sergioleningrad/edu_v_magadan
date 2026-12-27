document.addEventListener("DOMContentLoaded", async () => {
    const profileContainer = document.querySelector(".profile-section");
    const ordersContainer = document.querySelector(".user-orders");
    const ordersTable = document.querySelector(".user-orders table");

    const logoutButton = document.getElementById("logout-button");
    const loginSection = document.getElementById('login-section');
    const registerSection = document.getElementById('register-section');
    
    // переключиться на вход / регистрацию
    let registerMode = false;
    const loginSwitch = document.querySelectorAll('.register-switch-button'); 
    loginSwitch.forEach((a) => {        
        a.addEventListener("click", () => {
            registerMode = !registerMode;

            if (registerMode) {
                loginSection.classList.remove("active");
                registerSection.classList.add("active");
            } else {
                loginSection.classList.add("active");
                registerSection.classList.remove("active");
            }
        });
    });
 
    // Если токена нет, показываем формы регистрации и входа
    if (!getToken()) {        
        loginSection.classList.add("active");
        registerSection.classList.remove("active");
        profileContainer.classList.remove("active");
    
        return;
    }

    try {        
        
        // Загружаем профиль
        const user = await getMyProfile();

        if (user) {
            const fio = document.getElementById("profile-fio");
            fio.textContent = user.fio;

            const fio2 = document.getElementById("profile-fio2");
            fio2.textContent = user.fio;

            const userName = document.getElementById("profile-username");
            userName.textContent = user.username;

            const email = document.getElementById("profile-email");
            email.textContent = user.email;
        }

        // Загружаем заказы
        const orders = await getMyOrders();

        if (orders) {

            if (orders.length === 0) {
                const empty = document.createElement("td");
                empty.textContent = "У вас пока нет заказов.";
                empty.colSpan = 5;
                ordersTable.appendChild(empty);
            }

            orders.forEach(order => {
                const card = document.createElement("tr");
                card.className = "order-card";

                const id = document.createElement("td");
                id.textContent =
                    `${order.id}`;

                const trip = document.createElement("td");
                trip.textContent =
                    `${order.trip.departure_city} — Магадан`;

                const passengers = document.createElement("td");
                passengers.textContent =
                    `${order.passengers_seats}`;

                const price = document.createElement("td");
                price.textContent =
                    `${order.total_price} ₽`;
              
                const date = document.createElement("td");
                date.textContent =
                    `${new Date(order.trip.departure_date).toLocaleDateString("ru-RU")}`;

                card.append(id, trip, date, passengers, price);
                ordersTable.appendChild(card);
            });
        }

        profileContainer.classList.add("active");
        loginSection.classList.remove("active");
        registerSection.classList.remove("active");

    } catch (error) {
        if (profileContainer) {
            profileContainer.textContent =
                `Не удалось загрузить профиль: ${error.message}`;
        }

        if (ordersContainer) {
            ordersContainer.textContent =
                "Не удалось загрузить заказы.";
        }

        // Например, токен мог устареть
        if (error.message.includes("токен") ||
            error.message.includes("авториза")) {
            localStorage.removeItem("access_token");
        }
    }

    // Выход из аккаунта
    if (logoutButton) {
        logoutButton.addEventListener("click", () => {
            loginSection.classList.add("active");
            registerSection.classList.remove("active");
            profileContainer.classList.remove("active");
            logoutUser();
        });        
    }

});