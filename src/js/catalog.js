document.addEventListener("DOMContentLoaded", async () => {
    const catalogContainer = document.getElementsByClassName("catalog-block")[0];
    const isMainCatalog = !!document.getElementsByClassName("main-catalog-section")[0];

    if (!catalogContainer) return;

    catalogContainer.textContent = "Загрузка рейсов...";

    try {
        const trips = await getTrips();

        catalogContainer.replaceChildren();

        if (trips.length === 0) {
            catalogContainer.textContent = "Рейсов пока нет.";
            return;
        }

        if (isMainCatalog) trips.length = 12;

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

        //обработка сортировки
        const sortField = document.getElementById('sortBy');
        if (sortField?.length) sortField.addEventListener('change', (event) => onSort(event));

        //обработка фильтра каталога
        const catalogFilter = document.querySelector('.filter__form');
        const catalogBackup = document.querySelectorAll('.catalog-item');
        if (catalogFilter?.length) {
            catalogFilter.addEventListener('submit', (event) => filterCatalog(event, catalogBackup));    
            catalogFilter.addEventListener('reset', () => resetCatalog(catalogBackup));
        }

    } catch (error) {
        catalogContainer.textContent =
            `Не удалось загрузить рейсы: ${error.message}`;
    }
});


function filterCatalog(event, catalogBackup) {
    event.preventDefault();

    const cityFilter = event.target.querySelector('#cityFrom').value;
    const dateFilter = event.target.querySelector('#date').value !== '' ? new Date(event.target.querySelector('#date').value) : true;
    const seatsFilter = event.target.querySelector('#seats').value ? event.target.querySelector('#seats').value : true;
     
    const catalogContainer = document.querySelector('.catalog-block');

    if (!catalogContainer) {
        return;
    }
    
    resetCatalog(catalogBackup);
    const catalogItems = Array.from(catalogContainer.querySelectorAll('.catalog-item'));

    catalogContainer.innerHTML = '';

    catalogItems.forEach(item => {
        const cityMatch = cityFilter && item.querySelector('.catalog-item__title').textContent.includes(cityFilter);
        let parts = item.querySelector('.catalog-item__date').textContent.split("."); 
        parts = new Date(parts[2], parts[1] - 1, parseInt(parts[0]) + 1);
        parts.setUTCHours(0, 0, 0, 0);
        const dateMatch = dateFilter === true || (parts.getTime() === dateFilter.getTime());             
        const seatsMatch = seatsFilter === true || (parseInt(item.querySelector('.catalog-item__seats').textContent.match(/\d+/)[0]) === parseInt(seatsFilter));
        if (cityMatch && dateMatch && seatsMatch) catalogContainer.appendChild(item);
    });

    if (!catalogContainer.children.length) catalogContainer.insertAdjacentHTML('beforeend', '<p class="no-results">Совпадений не найдено</p>');
    
}

function onSort(event) {
    const sort = event.target.value.split(" ");
    const sortBy = sort[0];
    const sortDir = sort[1];

    doSort(sortBy, sortDir);
}

function doSort(sortBy, sortDir) {
    const catalogContainer = document.querySelector('.catalog-block');

    if (!catalogContainer) {
        return;
    }

    const catalogItems = Array.from(catalogContainer.querySelectorAll('.catalog-item'));

    catalogItems.sort((a, b) => {        
        let valueA = a.querySelector('.catalog-item__' + sortBy).textContent;
        let valueB = b.querySelector('.catalog-item__' + sortBy).textContent;
        
        if (sortBy === 'date') {
            let parts = valueA.split(".");  
            valueA = new Date(parts[2], parts[1] - 1, parts[0]);
            valueA = String(valueA.getTime());

            parts = valueB.split(".");
            valueB = new Date(parts[2], parts[1] - 1, parts[0]);
            valueB = String(valueB.getTime());
        } else {
            valueA = valueA.match(/\d+/)[0];
            valueB = valueB.match(/\d+/)[0];
        }

        // Преобразуем числовые значения
        const numA = Number(valueA);
        const numB = Number(valueB);

        if (
            valueA !== undefined &&
            valueB !== undefined &&
            valueA.trim() !== '' &&
            valueB.trim() !== '' &&
            !Number.isNaN(numA) &&
            !Number.isNaN(numB)
        ) {
            valueA = numA;
            valueB = numB;
        } else {
            valueA = (valueA ?? '').toString().toLowerCase();
            valueB = (valueB ?? '').toString().toLowerCase();
        }

        if (valueA < valueB) return sortDir.toLowerCase() === 'asc' ? -1 : 1;
        if (valueA > valueB) return sortDir.toLowerCase() === 'asc' ? 1 : -1;

        return 0;
    });

    if (catalogItems.length) {
        catalogItems.forEach(item => {
            catalogContainer.appendChild(item);
        });
    }
}

function resetCatalog(catalogBackup) {
    const catalogContainer = document.querySelector('.catalog-block');

    if (!catalogContainer) {
        return;
    }
    catalogContainer.innerHTML = '';
    catalogContainer.append(...catalogBackup);
}

