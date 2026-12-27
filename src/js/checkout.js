
document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const tripId = params.get("trip_id");

    const tripInfo = document.getElementsByClassName("checkout-section");
    const containerImage = document.querySelector(".card-image");
    const form = document.getElementById("order-form");
    const message = document.getElementById("order-message");
    
    const checkoutButton = document.getElementById("checkout-form__submit");

    let passengersSeats = [];
    
    checkToken();

    if (!tripId || !/^\d+$/.test(tripId)) {
        message.textContent = "Не выбран рейс.";
        checkoutButton.disabled = true;
        return;
    }

    try {
        const trip = await getTrip(tripId);

        containerImage.replaceChildren();

        const transport_img_url = document.createElement("img");
            transport_img_url.className = "card-image__picture";
            transport_img_url.alt = "изображение маршрутки";
            transport_img_url.dataset.fancybox = "";
            transport_img_url.src =
                `${trip.transport_image_url}`;



        const title = document.querySelector(".card-info__title .card-info__value");
        title.textContent =
            `${trip.departure_city} — Магадан`;

        const departure = document.querySelector(".card-info__date .card-info__value");
        departure.textContent =
            `${new Date(trip.departure_date).toLocaleDateString("ru-RU")}`;       
      
        const price = document.querySelector(".card-info__price .card-info__value");
        price.textContent = `${trip.price} ₽`;

        const seats = document.querySelector(".card-info__seats .card-info__value");
        seats.textContent =
            `${trip.available_seats_number}`;
                      

        containerImage.append(transport_img_url);

        //выбор мест
        const seatPickItems = document.querySelectorAll('[name="seat[]"]');
        if (seatPickItems?.length) {
            seatPickItems.forEach(a => {
                
                if (!trip.available_seats_array.includes(parseInt(a.value))) {
                    a.disabled = true;
                }
                a.addEventListener('change', (event) => pickSeats());
            });
        }

        if (trip.available_seats_number < 1) {
            form.hidden = true;
            message.textContent = "Свободных мест нет.";
            return;
        }

    } catch (error) {
        tripInfo.textContent =
        console.log(error.message);
            `Не удалось загрузить рейс: ${error.message}`;
            //document.location.href = "404.html";
        return;
    }
     
    
    checkoutButton.addEventListener("click", async (event) => {
        event.preventDefault();
        message.textContent = "";

        passengersSeats = pickSeats();

        if (!passengersSeats.length) {
            message.textContent = "Выберите хотя бы одно место";
            return;
        }

        try {
            const order = await createOrder(
                Number(tripId),
                passengersSeats
            );

            message.textContent =                
                `Заказ №${order.id} успешно оформлен! `;

            checkoutButton.disabled = true;
            checkoutButton.classList.add("hidden");

        } catch (error) {
            message.textContent =
                `Не удалось оформить заказ: ${error.message}`;
        }
    });
    
});

function pickSeats() {
    const seats = [...document.querySelectorAll('[name="seat[]"]:checked')].map((c) => c.value);

    document.querySelector('.pickedSeats').innerHTML = seats.length ? seats : '-';
    document.querySelector('.pickedSeatsNumber').innerHTML = seats.length;
    document.querySelector('.pickedSeatsPrice').innerHTML = (seats.length * parseInt(document.querySelector('.card-info__price-value').textContent.replaceAll(' ', ''))) + ' ₽'; 
    return seats;   
}

function checkToken() {
    const loginSection = document.getElementById('login-section');
    const registerSection = document.getElementById('register-section');
    const checkoutButton2 = document.getElementById("checkout-form__submit");

    if (!getToken()) {        
        loginSection.classList.add("active");
        registerSection.classList.remove("active");
        checkoutButton2.disabled = true;
    
        return;
    } else {
        loginSection.classList.remove("active");
        registerSection.classList.remove("active");
        checkoutButton2.removeAttribute('disabled');
    }
}