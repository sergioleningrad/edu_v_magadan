document.addEventListener('DOMContentLoaded', () => {
    //обработка формы контактов
    const contactsForm = document.getElementById('contactsForm');
    if (contactsForm?.length) contactsForm.addEventListener('submit', (event) => validateForm(event));
        
    //обработка карты
    if (typeof ymaps !== "undefined") {
        ymaps.ready(initMap);
    } else {
        const mapContainer = document.querySelector('.map');
        if (mapContainer) mapContainer.classList.add('error');
    }

    //увеличение картинки в модальном окне
    const fancyboxItems = document.querySelectorAll('[data-fancybox]');
    if (typeof Fancybox !== "undefined" && fancyboxItems?.length) {
        Fancybox.bind("[data-fancybox]", {        
        });
    }
});

//функции

function validateForm(event) {
    event.preventDefault(); 
    
    const form = document.getElementById(event.target.id);
    const fields = form.querySelectorAll('input:not([type="submit"]), textarea, select');
    fields.forEach(field => {
        const value = field.value.trim();
        let valid = true;
        let errorEl;
       
        if (value === '') {
            valid = false;            
            errorEl = field.parentNode?.querySelector('.error');
            errorEl.textContent = "Это обязательное поле";
        }

        if (field.name.includes('name')) {
            if (value.length < 2) {
                valid = false;
                errorEl = field.parentNode?.querySelector('.error');
                errorEl.textContent = "Введите не менее двух букв";
            }
        }

        if (field.name.includes('email')) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(value)) {
                valid = false;
                errorEl = field.parentNode?.querySelector('.error');
                errorEl.textContent = "Некорректный email";
            }
        }

        if (!valid) field.parentNode.classList.add('invalid'); 
        else field.parentNode.classList.remove('invalid'); 
    });

    const invalidFormItems = form.querySelectorAll('.invalid');
    if (!invalidFormItems.length) {
        const formMessage = document.getElementById("form-message");
        formMessage.textContent = "Спасибо за Ваше обращение! Мы свяжемся с Вами в ближайшее время.";
        form.reset();
    };
}

async function initMap() {
    var map = new ymaps.Map("map", {
      center: [59.581302, 150.812027], 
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

