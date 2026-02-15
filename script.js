document.addEventListener('DOMContentLoaded', function() {
    const submitButton = document.getElementById('submitBtn');
    const nameInput = document.getElementById('guestName');
    const responseMessage = document.getElementById('responseMessage');

    // ВСТАВЬ СВОЮ ССЫЛКУ СЮДА!!!
    const googleScriptURL = 'https://script.google.com/macros/s/AKfycby576JRqcQl3zPRVHKe0CC-rM5i0OAZ7hO-pbgbkeMTLoMYH5nZ_lM346gW7EanOch8/exec';

    submitButton.addEventListener('click', function(event) {
        event.preventDefault(); // Чтобы страница не перезагружалась
        
        const guestName = nameInput.value.trim();
        
        if (guestName === '') {
            alert('Пожалуйста, введите ваше имя!');
            return;
        }

        // Показываем, что идет отправка
        submitButton.textContent = 'Отправка...';
        submitButton.disabled = true;

        // Отправляем данные в Google Таблицу
        fetch(googleScriptURL, {
            method: 'POST',
            mode: 'no-cors', // Важно для работы с Google Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name: guestName })
        })
        .then(() => {
            // Даже если мы не видим ответа из-за no-cors, считаем что успешно
            responseMessage.style.display = 'block';
            responseMessage.textContent = 'Спасибо, ' + guestName + '! Ждем вас ❤️';
            responseMessage.style.color = 'green';
            nameInput.value = ''; // Очищаем поле
            submitButton.textContent = 'Подтвердить';
            submitButton.disabled = false;
        })
        .catch(error => {
            console.error('Ошибка:', error);
            responseMessage.style.display = 'block';
            responseMessage.textContent = 'Что-то пошло не так. Попробуйте позже или напишите нам лично.';
            responseMessage.style.color = 'red';
            submitButton.textContent = 'Подтвердить';
            submitButton.disabled = false;
        });
    });
});