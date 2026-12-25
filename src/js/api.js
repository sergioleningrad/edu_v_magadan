const API_URL = "http://127.0.0.1:8000";


// Получение JWT-токена
function getToken() {
    return localStorage.getItem("access_token");
}


// Универсальная функция запросов к API
async function apiRequest(endpoint, options = {}) {
    const headers = {
        ...(options.headers || {})
    };

    if (options.body && !(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    const token = getToken();

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const message = data?.detail || "Произошла ошибка";
        throw new Error(message);
    }

    return data;
}


// Получение списка рейсов
async function getTrips() {
    return apiRequest("/api/trips/");
}


// Получение рейса по ID
async function getTrip(tripId) {
    return apiRequest(`/api/trips/${tripId}`);
}


// Регистрация пользователя
async function registerUser(userData) {
    return apiRequest("/api/users/register", {
        method: "POST",
        body: JSON.stringify(userData)
    });
}


// Вход пользователя
async function loginUser(email, password) {
    const formData = new URLSearchParams();

    formData.append("username", email);
    formData.append("password", password);

    const response = await fetch(`${API_URL}/api/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: formData
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(data?.detail || "Ошибка входа");
    }

    localStorage.setItem("access_token", data.access_token);

    return data;
}


// Получение профиля пользователя
async function getMyProfile() {
    return apiRequest("/api/users/me");
}


// Оформление заказа
async function createOrder(tripId, passengersCount) {
    return apiRequest("/api/orders/", {
        method: "POST",
        body: JSON.stringify({
            trip_id: tripId,
            passengers_count: passengersCount
        })
    });
}


// Получение заказов пользователя
async function getMyOrders() {
    return apiRequest("/api/orders/my");
}


// Получение отдельного заказа
async function getOrder(orderId) {
    return apiRequest(`/api/orders/${orderId}`);
}


// Выход из аккаунта
function logoutUser() {
    localStorage.removeItem("access_token");
    window.location.href = "checkout.html";
}