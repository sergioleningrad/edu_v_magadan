document.addEventListener("DOMContentLoaded", async () => {
    const catalogContainer = document.getElementsByClassName("catalog-block")[0];

    if (!catalogContainer) return;

    catalogContainer.textContent = "Загрузка рейсов...";

    try {
        const trips = await getTrips();

        catalogContainer.replaceChildren();

        if (trips.length === 0) {
            catalogContainer.textContent = "Рейсов пока нет.";
            return;
        }

        trips.forEach(trip => {
            const card = document.createElement("div");
            card.className = "catalog-item";

            const title = document.createElement("p");
            title.className = "catalog-item__title";
            title.textContent =
                `${trip.departure_city} — Магадан`;

            const date = document.createElement("p");
            date.className = "catalog-item__date";
            date.textContent =
                `${new Date(trip.departure_date).toLocaleDateString("ru-RU")}`;

            const transport_img_url = document.createElement("img");
            transport_img_url.className = "catalog-item__image";
            transport_img_url.alt = "изображение маршрутки";
            transport_img_url.dataset.fancybox = "";
            transport_img_url.src =
                `${trip.transport_image_url}`;

            const price = document.createElement("p");
            price.className = "catalog-item__price";
            price.textContent =
                `${trip.price} ₽`;

            const seats = document.createElement("p");
            seats.className = "catalog-item__seats";
            seats.textContent =
                `Кол-во свободных мест - ${trip.available_seats_number}`;

            const link = document.createElement("a");
            link.className = "button catalog-item__link";
            link.href = `card.html?id=${encodeURIComponent(trip.id)}`;
            link.textContent = "Подробнее";

            card.append(transport_img_url, title, date, price, seats, link);
            catalogContainer.appendChild(card);
        });

        //увеличение картинки в модальном окне
        const fancyboxItems = document.querySelectorAll('[data-fancybox]');        
        if (typeof Fancybox !== "undefined" && fancyboxItems?.length) {
            Fancybox.bind("[data-fancybox]", {        
            });
        }

    } catch (error) {
        catalogContainer.textContent =
            `Не удалось загрузить рейсы: ${error.message}`;
    }
});