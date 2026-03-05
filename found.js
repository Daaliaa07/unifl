// ================= إضافة عنصر موجود =================
function addFound() {
    // جلب القيم من الفورم
    const type = document.getElementById('type').value.trim();
    const place = document.getElementById('place').value.trim();
    const putPlace = document.getElementById('put_place').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const description = document.getElementById('description').value.trim();
    const imageInput = document.querySelector('input[type="file"]');
    let imageUrl = '';

    // تحقق من وجود الحقول المطلوبة
    if (!type || !place || !putPlace || !phone) {
        alert('يرجى ملء جميع الحقول المطلوبة!');
        return;
    }

    // إذا تم اختيار صورة، قراءة الصورة كـ Base64
    if (imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            imageUrl = e.target.result;
            saveFoundItem({ type, place, putPlace, phone, description, imageUrl });
        };
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        saveFoundItem({ type, place, putPlace, phone, description, imageUrl });
    }
}

// ================= حفظ العنصر في LocalStorage =================
function saveFoundItem(item) {
    // جلب العناصر الحالية من LocalStorage
    let foundItems = JSON.parse(localStorage.getItem('foundItems')) || [];

    // إضافة العنصر الجديد
    foundItems.push(item);

    // حفظ في LocalStorage
    localStorage.setItem('foundItems', JSON.stringify(foundItems));

    // تنظيف الفورم
    document.getElementById('type').value = '';
    document.getElementById('place').value = '';
    document.getElementById('put_place').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('description').value = '';
    document.querySelector('input[type="file"]').value = '';

    alert('تم نشر العنصر بنجاح!');

    // إعادة التوجيه إلى صفحة الموجودات (found.html)
    window.location.href = 'found.html';
}

// ================= عرض العناصر في صفحة الموجودات =================
function displayFoundItems() {
    const container = document.querySelector('.cards-container');
    if (!container) return;

    let foundItems = JSON.parse(localStorage.getItem('foundItems')) || [];
    container.innerHTML = '';

    foundItems.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';

        let imgHTML = item.imageUrl ? `<img src="${item.imageUrl}" alt="${item.type}" class="item-img">` : '';

        card.innerHTML = `
            ${imgHTML}
            <div class="card-content">
                <h3>${item.type}</h3>
                <p><strong>المكان الذي وجد فيه:</strong> ${item.place}</p>
                <p><strong>المكان الذي وضع فيه:</strong> ${item.putPlace}</p>
                <p><strong>رقم التواصل:</strong> ${item.phone}</p>
                <p><strong>الوصف:</strong> ${item.description}</p>
                <a href="details.html" class="btn found">عرض التفاصيل</a>
            </div>
        `;

        container.appendChild(card);
    });
}

// عند تحميل صفحة الموجودات، عرض العناصر
document.addEventListener('DOMContentLoaded', () => {
    displayFoundItems();
});