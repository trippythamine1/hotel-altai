const bookingForm = document.forms['bookingForm'];

if (bookingForm) {
    bookingForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const hidRoom = document.getElementById('hid-room');
        const hidDate = document.getElementById('hid-date');
        const hidGuests = document.getElementById('hid-guests');
        const hidNights = document.getElementById('hid-nights');

        if (hidRoom && typeof roomNames !== 'undefined') hidRoom.value = roomNames.at(roomIdx);
        if (hidDate && typeof selectedDateText !== 'undefined') hidDate.value = selectedDateText;
        if (hidGuests && typeof guests !== 'undefined') hidGuests.value = guests;
        if (hidNights && typeof nights !== 'undefined') hidNights.value = nights;

        const formData = new FormData(bookingForm);
        const dataObj = Object.fromEntries(formData.entries());

        console.log('--- Данные формы бронирования (FormData) ---');
        for (let [key, value] of formData.entries()) {
            console.log(key + ':', value);
        }
        console.log('Объект заявки:', dataObj);

        const isHoliday = document.getElementById('t2') && document.getElementById('t2').checked;
        const accentColor = isHoliday ? '#fde047' : '#5eead4';
        const btnTextColor = isHoliday ? '#1c1708' : '#0f1c1a';

        const guestName = formData.get('guest_name').trim();
        const guestPhone = formData.get('guest_phone').replace(/\D/g, '');

        if (!guestName || guestName.length < 2) {
            Swal.fire({
                icon: 'error',
                title: 'Ошибка заполнения',
                text: 'Пожалуйста, введите корректное имя (минимум 2 символа).',
                background: '#162421',
                color: '#ffffff',
                confirmButtonColor: accentColor,
                confirmButtonText: '<span style="color:' + btnTextColor + ';font-weight:700">Понятно</span>'
            });
            return;
        }

        if (guestPhone.length < 11) {
            Swal.fire({
                icon: 'error',
                title: 'Неверный номер телефона',
                text: 'Введите полный номер телефона из 11 цифр.',
                background: '#162421',
                color: '#ffffff',
                confirmButtonColor: accentColor,
                confirmButtonText: '<span style="color:' + btnTextColor + ';font-weight:700">Исправить</span>'
            });
            return;
        }

        const orderNum = '#ALT-' + Math.floor(1000 + Math.random() * 9000);
        const totalStr = typeof formatRub === 'function' ? formatRub(displayedTotal) : '';

        if (typeof burstPromoSparks === 'function' && typeof submitBtn !== 'undefined') {
            burstPromoSparks(submitBtn);
        }

        Swal.fire({
            icon: 'success',
            title: 'Бронь ' + orderNum + ' подтверждена!',
            html:
                '<div style="text-align:left;font-size:0.92rem;line-height:1.7;margin-top:8px">' +
                'Гость: <b>' + guestName + '</b><br>' +
                'Телефон: <b>' + formData.get('guest_phone') + '</b><br>' +
                'Номер: <b>' + formData.get('room') + '</b><br>' +
                'Дата заезда: <b>' + formData.get('checkin_date') + '</b> (' + formData.get('nights') + ' ноч., гостей: ' + formData.get('guests') + ')<br>' +
                'Итоговая сумма: <b>' + totalStr + '</b>' +
                '</div>',
            background: isHoliday ? '#241c0c' : '#162421',
            color: '#ffffff',
            confirmButtonColor: accentColor,
            confirmButtonText: '<span style="color:' + btnTextColor + ';font-weight:700">Отлично</span>'
        });

        const savedInfo = orderNum + ' • ' + formData.get('room') + ' (' + formData.get('checkin_date') + ', ' + totalStr + ')';
        localStorage.setItem('altaiLastOrder', savedInfo);
        if (typeof showLastOrder === 'function') showLastOrder();

        bookingForm.reset();
        if (typeof guests !== 'undefined') guests = 1;
        if (typeof nights !== 'undefined') nights = 1;
        if (typeof promoDiscount !== 'undefined') promoDiscount = 1;
        if (typeof promoBtn !== 'undefined' && promoBtn) {
            promoBtn.textContent = 'Применить';
            promoBtn.classList.remove('applied');
        }
        document.querySelectorAll('.g-pill').forEach(function(p, i) { p.classList.toggle('active', i === 0); });
        document.querySelectorAll('.srv-chip').forEach(function(c) { c.classList.remove('active'); });
        if (typeof updateNightLabel === 'function') updateNightLabel();
        if (typeof updateBtnProgress === 'function') updateBtnProgress();
        if (typeof renderCalendar === 'function') renderCalendar();
        if (isHoliday) {
            document.getElementById('t1').checked = false;
            document.getElementById('t2').checked = true;
            if (typeof recalcAll === 'function') recalcAll();
        }
    });
}
