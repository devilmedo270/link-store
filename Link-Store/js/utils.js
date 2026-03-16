// js/utils.js

// 1. دالة تنسيق العملة (عشان لما نحب نضيف علامات عشرية أو فاصلة)
const formatPrice = (price) => {
    return `${Number(price).toLocaleString()} ${CONFIG.currency}`;
};

// 2. دالة حفظ أي داتا في الـ LocalStorage بطريقة آمنة
const saveToStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// 3. دالة استرجاع أي داتا من الـ LocalStorage
const getFromStorage = (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

// 4. دالة إنشاء "Toast" (التنبيه البريميوم اللي بيظهر ويختفي)
const showNotification = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerText = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
};