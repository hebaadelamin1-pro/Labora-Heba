let isSignUpMode = false;

window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('mode') === 'signup') activateSignUpMode();
};

function activateSignUpMode() {
    isSignUpMode = true;
    document.getElementById('authTitle').innerText = "إنشاء حساب جديد";
    document.getElementById('authSubtitle').innerText = "ابدئي رحلتك مع LABORA AI اليوم";
    document.getElementById('authSubmitBtn').innerText = "ابدأ الآن مجاناً";
    document.getElementById('switchText').innerText = "لديك حساب بالفعل؟";
    document.getElementById('toggleAuthBtn').innerText = "سجلي دخولك";
    
   
    document.getElementById('labNameGroup').style.display = "block";
    document.getElementById('phoneGroup').style.display = "block";
    document.getElementById('formOptions').style.display = "none";
}

function activateLoginMode() {
    isSignUpMode = false;
    document.getElementById('authTitle').innerText = "تسجيل الدخول";
    document.getElementById('authSubtitle').innerText = "أهلاً بكِ مجدداً في نظامك الذكي";
    document.getElementById('authSubmitBtn').innerText = "دخول للنظام";
    document.getElementById('switchText').innerText = "ليس لديك حساب؟";
    document.getElementById('toggleAuthBtn').innerText = "إنشاء حساب جديد";
    
    // إخفاء الحقول الإضافية
    document.getElementById('labNameGroup').style.display = "none";
    document.getElementById('phoneGroup').style.display = "none";
    document.getElementById('formOptions').style.display = "flex";
}

function toggleAuthMode(event) {
    event.preventDefault();
    isSignUpMode ? activateLoginMode() : activateSignUpMode();
}

function togglePasswordVisibility() {
    const passInput = document.getElementById('authPassword');
    passInput.type = passInput.type === 'password' ? 'text' : 'password';
}

function handleAuthSubmit(event) {
    event.preventDefault();
    if (!isSignUpMode) {
        window.location.href = "reception.html"; 
    } else {
        alert("تم إنشاء حساب المختبر بنجاح! يمكنكِ الآن تسجيل الدخول.");
        activateLoginMode();
    }
}





