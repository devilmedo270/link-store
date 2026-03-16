// js/cart.js

// 1. إضافة منتج للسلة
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('mzone_cart')) || [];
    
    // التأكد إنه مش موجود قبل كدة عشان منكررش
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
        alert("المنتج ده موجود بالفعل في السلة! 🛒");
    } else {
        cart.push(product);
        localStorage.setItem('mzone_cart', JSON.stringify(cart));
        alert("تمت الإضافة للسلة بنجاح!");
    }
}

// 2. عرض السلة وحساب الإجمالي
function renderCart() {
    const cart = JSON.parse(localStorage.getItem('mzone_cart')) || [];
    const container = document.getElementById('cart-items');
    const totalDiv = document.getElementById('total-price');
    
    if (cart.length === 0) {
        container.innerHTML = "<p style='text-align:center;'>السلة فاضية.. ارجع للمتجر وضيف موبايلات! 📱</p>";
        totalDiv.innerText = "الإجمالي: 0 EGP";
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        total += Number(item.price);
        return `
            <div class="cart-item" style="display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #333;">
                <span>${item.name}</span>
                <span>${item.price} EGP</span>
                <button onclick="removeFromCart(${item.id})" style="color:red; cursor:pointer;">حذف</button>
            </div>
        `;
    }).join('');

    totalDiv.innerText = `إجمالي السعر: ${total} EGP`;
}

// 3. حذف منتج من السلة
function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('mzone_cart')) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('mzone_cart', JSON.stringify(cart));
    renderCart(); // تحديث الصفحة فوراً
}

// 4. طلب عبر واتساب (اللمسة البريميوم)
function orderWhatsApp() {
    const cart = JSON.parse(localStorage.getItem('mzone_cart')) || [];
    if (cart.length === 0) return alert("السلة فاضية يا وحش!");

    let message = "مرحباً، أريد طلب المنتجات التالية:%0A";
    cart.forEach(item => {
        message += `- ${item.name} (${item.price} EGP)%0A`;
    });

    const phoneNumber = "201012345678"; // حط رقمك هنا
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}
// js/config.js
// ده الملف اللي بتعدل فيه بياناتك الأساسية عشان متتعبش في تغييرها جوه الكود كله

const CONFIG = {
    // رقم الواتساب اللي هيجيلك عليه الطلبات (بالصيغة الدولية)
    whatsappNumber: "201012345678", 
    
    // اسم المتجر (عشان يظهر في العناوين والرسائل)
    storeName: "Link-Store",
    
    // إعدادات الـ LocalStorage (عشان لو غيرت اسم الخزنة، تغيره هنا بس)
    keys: {
        phones: "mzone_phones",
        cart: "mzone_cart"
    },
    
    // عملة المتجر
    currency: "EGP"
};

// ملاحظة: اربط الملف ده في كل صفحات الـ HTML قبل باقي ملفات الـ JS
// مثال: <script src="js/config.js"></script>