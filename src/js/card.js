document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const tripId = params.get("id");

    const container = document.getElementsByClassName("card-block")[0];
    const containerImage = document.getElementsByClassName("card-image")[0];
    
    if (!container) return;
    if (!tripId || !/^\d+$/.test(tripId)) {
        container.textContent = "Некорректный ID рейса.";        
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
       

        const button = document.querySelector(".card-info__link");
        button.href = `checkout.html?trip_id=${encodeURIComponent(trip.id)}`;        

        containerImage.append(transport_img_url);
       

    } catch (error) {
        container.textContent =
            `Не удалось загрузить рейс: ${error.message}`;
            window.location.href = '404.html';
    }
});