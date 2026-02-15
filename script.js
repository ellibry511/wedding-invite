// Ждем, когда загрузится вся страница
document.addEventListener('DOMContentLoaded', function() {
    // Находим нашу кнопку
    const button = document.querySelector('.rsvp-button');
    
    // Вешаем на нее обработчик события "клик"
    button.addEventListener('click', function(event) {
        event.preventDefault(); // Отменяем переход по ссылке
        
        // Показываем приветственное окошко
        alert('Спасибо, что будете с нами! Мы свяжемся с вами для уточнения деталей.');
        
        // Можно даже спросить имя
        let name = prompt('Как к вам обращаться?');
        if (name) {
            alert('Отлично, ' + name + '! Ждем вас ❤️');
        }
    });
});