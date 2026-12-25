document.addEventListener('DOMContentLoaded', () => {
    //обработка формы контактов
    const contactsForm = document.getElementById('contactsForm');
    if (contactsForm?.length) contactsForm.addEventListener('submit', (event) => validateForm(event));

    //обработка формы оформления заказов
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm?.length) checkoutForm.addEventListener('submit', (event) => validateForm(event));
    
    //обработка карты
    if (typeof ymaps !== "undefined") {
        ymaps.ready(initMap);
    } else {
        const mapContainer = document.querySelector('.map');
        if (mapContainer) mapContainer.classList.add('error');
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

    //выбор мест
    const seatPickItems = document.querySelectorAll('[name="seat[]"]');
    if (seatPickItems?.length) {
        seatPickItems.forEach(a => {
            a.addEventListener('change', (event) => pickSeats());
        });
    }

    //увеличение картинки в модальном окне
    const fancyboxItems = document.querySelectorAll('[data-fancybox]');
    if (typeof Fancybox !== "undefined" && fancyboxItems?.length) {
        Fancybox.bind("[data-fancybox]", {        
        });
    }
});

//функции
function pickSeats() {
    const seats = [...document.querySelectorAll('[name="seat[]"]:checked')].map((c) => c.value);
    document.querySelector('.pickedSeats').innerHTML = seats.length ? seats : '-';
    document.querySelector('.pickedSeatsNumber').innerHTML = seats.length;
    document.querySelector('.pickedSeatsPrice').innerHTML = (seats.length * parseInt(document.querySelector('.card-info__price-value').textContent.replaceAll(' ', ''))) + ' ₽';    
}

function resetCatalog(catalogBackup) {
    const catalogContainer = document.querySelector('.catalog-block');

    if (!catalogContainer) {
        return;
    }
    catalogContainer.innerHTML = '';
    catalogContainer.append(...catalogBackup);
}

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

function validateForm(event) {
    event.preventDefault(); 
    
    const form = document.getElementById(event.target.id);
    const fields = form.querySelectorAll('input:not([type="submit"]), textarea, select');
    fields.forEach(field => {
        const value = field.value.trim();
        let valid = true;

        if (value === '') valid = false;

        if (field.name.includes('name')) {
            if (value.length < 2) valid = false;
        }

        if (field.name.includes('email')) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(value)) {
                valid = false;
            }
        }

        if (!valid) field.parentNode.classList.add('invalid'); 
        else field.parentNode.classList.remove('invalid'); 
    });

    const invalidFormItems = form.querySelectorAll('.invalid');
    if (!invalidFormItems.length) form.submit();
}

async function initMap() {
    var map = new ymaps.Map("map", {
      center: [59.581302, 150.812027], // Москва
      zoom: 17,
      controls: ['zoomControl']
    });

    // Создаём метку
    var placemark = new ymaps.Placemark([59.581302, 150.812027], {
      name: 'Еду в Магадан',
      description: 'Еду в Магадан',
      balloonContent: 'г. Магадан, ул. Колымская, д. 14',
      draggable: true,
      hideIcon: false
    });

    // Добавляем на карту
    map.geoObjects.add(placemark);
}

