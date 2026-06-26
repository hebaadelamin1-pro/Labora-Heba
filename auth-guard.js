// دالة الحماية والـ Validation للسكاشن
function checkAccess(allowedRole) {
    // 1. الشيك الأول: هل فيه مستخدم عامل تسجيل دخول أصلاً؟
    const currentUser = JSON.parse(localStorage.getItem('labora_current_user'));

    if (!currentUser) {
        alert("عذراً، يجب تسجيل الدخول أولاً للوصول إلى هذه الصفحة!");
        window.location.href = 'login.html';
        return;
    }

    // 2. الشيك الثاني (الـ Validation): هل الـ role بتاعه هو المسموح له يدخل هنا؟
    if (currentUser.role !== allowedRole) {
        alert("غير مسموح لك بالدخول إلى هذا القسم! سيتم إعادة توجيهك.");
        
        // طالما داخل مكان غلط، بنشوف هو دور أيه ونوديه مكانه الصح
        if (currentUser.role === 'patient') window.location.href = 'patient.html';
        else if (currentUser.role === 'clinic') window.location.href = 'doctor.html';
        else if (currentUser.role === 'lab') window.location.href = 'admin.html';
        else window.location.href = 'login.html'; // لو حصل أي مشكلة تانية يرجع للوجن
    }
}

// دالة لتسجيل الخروج (Logout) عشان لو حب يقفل حسابه
function logout() {
    localStorage.removeItem('labora_current_user');
    window.location.href = 'login.html';
}