// ইনপুট এবং ফক্স স্লাইডিং হ্যান্ডলিং
const loginBox = document.getElementById('loginBox');
const registerBox = document.getElementById('registerBox');
const switchToRegister = document.getElementById('switch-to-register');
const switchToLogin = document.getElementById('switch-to-login');

// লগইন থেকে রেজিস্ট্রেশন ফর্মে সুইচ করার ফাংশন
switchToRegister.addEventListener('click', () => {
    loginBox.classList.remove('active');
    registerBox.classList.add('active');
});

// রেজিস্ট্রেশন থেকে পুনরায় লগইন ফর্মে ফিরে আসার ফাংশন
switchToLogin.addEventListener('click', () => {
    registerBox.classList.remove('active');
    loginBox.classList.add('active');
});