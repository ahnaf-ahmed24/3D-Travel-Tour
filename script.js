// // ১. ১০০টি টুরিস্ট প্লেসের ডেটা অটো-জেনারেট করার ফাংশন
// const tourData = [];
// const placesInBangladesh = [
//     "কক্সবাজার", "সুন্দরবন", "সাজেক ভ্যালি", "শ্রীমঙ্গল", "সেন্ট মার্টিন", 
//     "রাঙ্গামাটি", "বিছনাকান্দি", "কুয়াকাটা সৈকত", "বান্দরবান", "টাঙ্গুয়ার হাওর",
//     "জাফলং", "নীলগিরি", "লালবাগ কেল্লা", "আহসান মঞ্জিল", "মহাস্থানগড়", 
//     "সোনারগাঁও", "কাপ্তাই লেক", "খাগড়াছড়ি", "পাথরিয়া পাহাড়", "ভোলাগঞ্জ"
// ];

// const facilitiesList = [
//     ["লাক্সারি হোটেল রিসোর্ট", "অভিজ্ঞ লোকাল গাইড", "রোজ ৩ বেলা খাবার"],
//     ["এসি জিপে যাতায়াত", "ট্রেকিং পারমিশন", "দুপুরের বারবিকিউ ভোজ"],
//     ["প্রিমিয়াম ভিউ কটেজ", "ফ্রি এন্ট্রি টিকিট", "লোকাল সাইটসিয়িং"],
//     ["シップ বা বোট রাইড", "নিরাপদ নিরাপত্তা বেষ্টনী", "ছবি তোলার জন্য ফটোগ্রাফার"]
// ];

// // ১০০টি টুরিস্ট প্লেসের জন্য ডেটা ও ছবি সাজানো হচ্ছে
// for (let i = 1; i <= 100; i++) {
//     const basePlace = placesInBangladesh[(i - 1) % placesInBangladesh.length];
//     const facilitiesIndex = i % facilitiesList.length;
    
//     tourData.push({
//         title: `${basePlace} স্পেশাল ট্যুর - ${i}`,
//         price: `${3000 + (i * 150)}`, // ডাইনামিক প্রাইস
//         img: `https://picsum.photos/seed/travel_tour_${i}/300/450`,
//         facilities: facilitiesList[facilitiesIndex]
//     });
// }

// const ring = document.getElementById('tourRing');
// const detailCard = document.getElementById('detailCard');
// const cardImg = document.getElementById('cardImg');
// const cardTitle = document.getElementById('cardTitle');
// const cardPrice = document.getElementById('cardPrice');
// const cardFacilities = document.getElementById('cardFacilities');

// const totalItems = tourData.length;

// // মোবাইল ও ডেস্কটপ সাইজ ডিটেক্ট করে ব্যাসার্ধ এবং জুম সেট করা
// const radius = window.innerWidth < 768 ? 700 : 1600; 
// const defaultZoom = window.innerWidth < 768 ? -800 : -1300;

// let isDragging = false;
// let startX = 0;
// let targetRotationY = 0;
// let isMobile = window.innerWidth < 768;

// // ২. ১০০টি ছবি দিয়ে রিং সাজানো
// tourData.forEach((data, index) => {
//     const item = document.createElement('div');
//     item.classList.add('img-item');
    
//     const angle = (index * 360) / totalItems;
//     item.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
//     item.setAttribute('data-index', index);
//     item.setAttribute('data-angle', angle);

//     const img = document.createElement('img');
//     img.src = data.img;
//     img.alt = data.title;
//     img.loading = "lazy"; // অলস লোডিং (Lazy Loading)
    
//     item.appendChild(img);
//     ring.appendChild(item);

//     // ছবি বা কার্ডে সরাসরি ক্লিক করলে সেটি স্মুথলি ঘুরে সামনে চলে আসবে
//     item.addEventListener('click', (e) => {
//         if (!isDragging) {
//             targetRotationY = -angle; // ছবিটি যেন ঠিক সেন্টারে চলে আসে
//             ring.style.transform = `translateZ(${defaultZoom}px) rotateX(-10deg) rotateY(${targetRotationY}deg)`;
            
//             // পূর্বের একটিভ ক্লাস রিমুভ করে নতুনটিতে অ্যাড করা
//             document.querySelectorAll('.img-item').forEach(el => el.classList.remove('active'));
//             item.classList.add('active');
//             showCard(index);
//         }
//     });
// });

// // প্রথমবার পেজ লোড হওয়ার পর একদম সামনের (প্রথম) কার্ডটি স্বয়ংক্রিয়ভাবে দেখাবে
// setTimeout(() => {
//     const firstItem = document.querySelector('.img-item');
//     if (firstItem) {
//         firstItem.classList.add('active');
//         showCard(0);
//     }
// }, 500);

// // ৩. মাঝখানের তথ্য কার্ড প্রদর্শন করার ফাংশন
// // function showCard(index) {
// //     const data = tourData[index];
// //     cardImg.src = data.img;
// //     cardTitle.innerText = data.title;
// //     cardPrice.innerText = Number(data.price).toLocaleString('bn-BD'); // বাংলায় মূল্য রূপান্তর
    
// //     cardFacilities.innerHTML = "";
// //     data.facilities.forEach(fac => {
// //         const li = document.createElement('li');
// //         li.innerText = fac;
// //         cardFacilities.appendChild(li);
// //     });
    
// //     detailCard.classList.add('show');
// // }

// // এই ফাংশনটি দিয়ে আপনার ফাইলের বর্তমান showCard(index) প্রতিস্থাপন করুন
// function showCard(index) {
//     const data = tourData[index];
    
//     cardImg.src = data.img;
//     cardTitle.innerText = data.title;
    
//     // মেইন কার্ডে শুধু বেসিক (স্টার্টার) প্রাইস দেখাবে
//     cardPrice.innerText = Number(data.price).toLocaleString('bn-BD'); 
    
//     // মেইন কার্ডে শুধু মূল আকর্ষণ (১ম ফ্যাসিলিটি) দেখাবে
//     cardFacilities.innerHTML = `<li>${data.facilities[0]}</li>`;
    
//     // নিচের ৩টি প্যাকেজের জন্য মূল নাম আপডেট
//     document.getElementById('selectedPlaceTitle').innerText = `নির্বাচিত প্যাকেজ: ${data.title}`;

//     const basePrice = Number(data.price);
    
//     // ১. নিচে বেসিক প্যাকেজ কার্ডের ডাটা আপডেট
//     document.getElementById('detailBasicPrice').innerText = basePrice.toLocaleString('bn-BD');
//     document.getElementById('detailBasicFeatures').innerHTML = `
//         <li>${data.facilities[0]}</li>
//         <li style="color: #6b7280; text-decoration: line-through;">কোন লাঞ্চ/ডিনার সুবিধা নেই</li>
//         <li style="color: #6b7280; text-decoration: line-through;">লোকাল যাতায়াত প্যাকেজ বহির্ভূত</li>
//     `;

//     // ২. নিচে স্ট্যান্ডার্ড প্যাকেজ কার্ডের ডাটা আপডেট (দাম + ১৫০০ টাকা)
//     const standardPrice = basePrice + 1500;
//     document.getElementById('detailStandardPrice').innerText = standardPrice.toLocaleString('bn-BD');
//     document.getElementById('detailStandardFeatures').innerHTML = `
//         <li>${data.facilities[0]}</li>
//         <li>${data.facilities[1]}</li>
//         <li style="color: #6b7280; text-decoration: line-through;">কোন প্রিমিয়াম ভিউ বা লাক্সারি কটেজ নেই</li>
//     `;

//     // ৩. নিচে প্রিমিয়াম প্যাকেজ কার্ডের ডাটা আপডেট (দাম + ৩৫০০ টাকা)
//     const premiumPrice = basePrice + 3500;
//     document.getElementById('detailPremiumPrice').innerText = premiumPrice.toLocaleString('bn-BD');
//     document.getElementById('detailPremiumFeatures').innerHTML = `
//         <li>${data.facilities[0]}</li>
//         <li>${data.facilities[1]}</li>
//         <li>${data.facilities[2] || "ভিআইপি ট্রান্সপোর্ট এবং ৫-স্টার হোটেল লাউঞ্জ"}</li>
//     `;

//     detailCard.classList.add('show');
// }

// // ৪. রিং ড্র্যাগ এবং সোয়াইপ হ্যান্ডলিং
// function startAction(clientX, targetElement) {
//     // পরিবর্তন: ডিটেইলস কার্ড অথবা নেভবারের ওপরে ক্লিক করলে রিং যাতে না ঘোরে
//     if (targetElement.closest('.detail-card') || targetElement.closest('.navbar')) return;
    
//     isDragging = true;
//     startX = clientX;
//     ring.style.transition = 'none'; // ড্র্যাগ করার সময় ল্যাগ এড়াতে ট্রানজিশন অফ রাখা হয়েছে
    
//     // ঘোরানো শুরু করলে কার্ডটি সাময়িকভাবে বন্ধ থাকবে যাতে স্ক্রিন পরিষ্কার দেখায়
//     detailCard.classList.remove('show'); 
// }

// function moveAction(clientX) {
//     if (!isDragging) return;
//     const deltaX = clientX - startX;
//     startX = clientX;
//     targetRotationY += deltaX * 0.12; // ১০০ ছবির জন্য রুটেশন স্পিড অপ্টিমাইজড

//     ring.style.transform = `translateZ(${defaultZoom}px) rotateX(-10deg) rotateY(${targetRotationY}deg)`;
// }

// function stopAction() {
//     if (!isDragging) return;
//     isDragging = false;
    
//     // মাউস/টাচ ছাড়ার পর আবার স্মুথনেস ফিরিয়ে আনা
//     ring.style.transition = 'transform 0.4s cubic-bezier(0.1, 0.8, 0.2, 1)';
    
//     // ড্র্যাগ বা সোয়াইপ শেষ হওয়া মাত্রই স্ক্রিনের ঠিক মাঝখানে থাকা ছবিটি ডিটেক্ট করবে (মোবাইল ও ডেক্সটপ দুই জায়গাতেই)
//     setTimeout(findCenterItem, 150);
// }

// // ইভেন্ট লিসেনারস (ডেস্কটপ মাউস)
// document.addEventListener('mousedown', (e) => startAction(e.clientX, e.target));
// document.addEventListener('mousemove', (e) => moveAction(e.clientX));
// document.addEventListener('mouseup', stopAction);

// // ইভেন্ট লিসেনারস (মোবাইল টাচ)
// document.addEventListener('touchstart', (e) => startAction(e.touches[0].clientX, e.target), { passive: true });
// document.addEventListener('touchmove', (e) => moveAction(e.touches[0].clientX), { passive: true });
// document.addEventListener('touchend', stopAction);

// // ৫. সার্বজনীন সেন্টার ইমেজ ডিটেকশন ফাংশন (মোবাইল ও ডেক্সটপ উভয়ের জন্য)
// function findCenterItem() {
//     // বর্তমান এঙ্গেলকে ৩৬০ ডিগ্রির মাঝে কনভার্ট করা
//     let normalizedRotation = (-targetRotationY) % 360;
//     if (normalizedRotation < 0) normalizedRotation += 360;

//     let closestIndex = 0;
//     let minDiff = Infinity;

//     const items = document.querySelectorAll('.img-item');
//     items.forEach((item, index) => {
//         item.classList.remove('active');
//         let itemAngle = parseFloat(item.getAttribute('data-angle'));
        
//         // রিংয়ের বর্তমান অবস্থানের সাথে ইমেজের কোণের পার্থক্য বের করা
//         let diff = Math.abs(normalizedRotation - itemAngle);
//         if (diff > 180) diff = 360 - diff;

//         // যে ছবিটির ব্যবধান সবচেয়ে কম, সেটিই একদম সেন্টারে আছে
//         if (diff < minDiff) {
//             minDiff = diff;
//             closestIndex = index;
//         }
//     });

//     // সেন্টারের ছবিটিতে অ্যাক্টিভ বর্ডার দেওয়া এবং তার কার্ডটি স্ক্রিনে শো করা
//     items[closestIndex].classList.add('active');
//     showCard(closestIndex);
// }

// // খালি জায়গায় বা ব্যাকগ্রাউন্ডে ক্লিক করলে কার্ড বন্ধ করার চমৎকার ফিচার
// document.addEventListener('click', (e) => {
//     // পরিবর্তন: নেভবারে ক্লিক করলে যেন কার্ডটি বন্ধ না হয়ে যায়
//     if (!e.target.closest('.img-item') && !e.target.closest('.detail-card') && !e.target.closest('.navbar')) {
//         detailCard.classList.remove('show');
//         document.querySelectorAll('.img-item').forEach(el => el.classList.remove('active'));
//     }
// });

// // বাটনে ক্লিক করলে নিচে স্ক্রোল করার জন্য নতুন কোড (একদম নিচে যুক্ত করুন)
// document.querySelectorAll('.package-opt').forEach(opt => {
//     opt.addEventListener('click', () => {
//         const targetType = opt.getAttribute('data-target');
//         const scrollTarget = document.getElementById('packagesSection');
        
//         scrollTarget.scrollIntoView({ behavior: 'smooth' });
        
//         // সব কার্ড সাধারণ সাইজে নিয়ে আসা
//         document.querySelectorAll('.pkg-detail-card').forEach(card => {
//             card.style.transform = "scale(1)";
//         });
        
//         // কাঙ্ক্ষিত কার্ডটিকে সামান্য বড় (Scale) করা
//         const targetCard = document.getElementById(`card-${targetType}`);
//         if (targetCard) {
//             setTimeout(() => {
//                 targetCard.style.transform = "scale(1.08) translateY(-10px)";
//             }, 500); // স্ক্রোল শেষ হওয়া পর্যন্ত অপেক্ষা
//         }
//     });
// });












// ১. ১০০টি টুরিস্ট প্লেসের ডেটা অটো-জেনারেট করার ফাংশন
const tourData = [];
const placesInBangladesh = [
    "কক্সবাজার", "সুন্দরবন", "সাজেক ভ্যালি", "শ্রীমঙ্গল", "সেন্ট মার্টিন", 
    "রাঙ্গামাটি", "বিছনাকান্দি", "কুয়াকাটা সৈকত", "বান্দরবান", "টাঙ্গুয়ার হাওর",
    "জাফলং", "নীলগিরি", "লালবাগ কেল্লা", "আহসান মঞ্জিল", "مহাস্থানগড়", 
    "সোনারগাঁও", "কাপ্তাই লেক", "খাগড়াছড়ি", "পাথরিয়া পাহাড়", "ভোলাগঞ্জ"
];

const facilitiesList = [
    ["লাক্সারি হোটেল রিসোর্ট", "অভিজ্ঞ লোকাল গাইড", "রোজ ৩ বেলা খাবার"],
    ["এসি জিপে যাতায়াত", "ট্রেকিং পারমিশন", "দুপুরের বারবিকিউ ভোজ"],
    ["প্রিমিয়াম ভিউ কটেজ", "ফ্রি এন্ট্রি টিকিট", "লোকাল সাইটসিয়িং"],
    ["শিপ বা বোট রাইড", "নিরাপদ নিরাপত্তা বেষ্টনী", "ছবি তোলার জন্য ফটোগ্রাফার"]
];

// ১০০টি টুরিস্ট প্লেসের জন্য ডেটা ও ছবি সাজানো হচ্ছে
for (let i = 1; i <= 100; i++) {
    const basePlace = placesInBangladesh[(i - 1) % placesInBangladesh.length];
    const facilitiesIndex = i % facilitiesList.length;
    
    tourData.push({
        title: `${basePlace} স্পেশাল ট্যুর - ${i}`,
        price: `${3000 + (i * 150)}`, // ডাইনামিক প্রাইস
        img: `https://picsum.photos/seed/travel_tour_${i}/300/450`,
        facilities: facilitiesList[facilitiesIndex]
    });
}

const ring = document.getElementById('tourRing');
const detailCard = document.getElementById('detailCard');
const cardImg = document.getElementById('cardImg');
const cardTitle = document.getElementById('cardTitle');
const cardPrice = document.getElementById('cardPrice');
const cardFacilities = document.getElementById('cardFacilities');

const totalItems = tourData.length;

// মোবাইল ও ডেস্কটপ সাইজ ডিটেক্ট করে ব্যাসার্ধ এবং জুম সেট করা
const radius = window.innerWidth < 768 ? 700 : 1600; 
const defaultZoom = window.innerWidth < 768 ? -800 : -1300;

let isDragging = false;
let startX = 0;
let targetRotationY = 0;
let isMobile = window.innerWidth < 768;

// ২. ১০০টি ছবি দিয়ে রিং সাজানো
tourData.forEach((data, index) => {
    const item = document.createElement('div');
    item.classList.add('img-item');
    
    const angle = (index * 360) / totalItems;
    item.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
    item.setAttribute('data-index', index);
    item.setAttribute('data-angle', angle);

    const img = document.createElement('img');
    img.src = data.img;
    img.alt = data.title;
    img.loading = "lazy"; // অলস লোডিং (Lazy Loading)
    
    item.appendChild(img);
    ring.appendChild(item);

    // ছবি বা কার্ডে সরাসরি ক্লিক করলে সেটি স্মুথলি ঘুরে সামনে চলে আসবে
    item.addEventListener('click', (e) => {
        if (!isDragging) {
            targetRotationY = -angle; // ছবিটি যেন ঠিক সেন্টারে চলে আসে
            ring.style.transform = `translateZ(${defaultZoom}px) rotateX(-10deg) rotateY(${targetRotationY}deg)`;
            
            // পূর্বের একটিভ ক্লাস রিমুভ করে নতুনটিতে অ্যাড করা
            document.querySelectorAll('.img-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');
            showCard(index);
        }
    });
});

// প্রথমবার পেজ লোড হওয়ার পর একদম সামনের (প্রথম) কার্ডটি স্বয়ংক্রিয়ভাবে দেখাবে
setTimeout(() => {
    const firstItem = document.querySelector('.img-item');
    if (firstItem) {
        firstItem.classList.add('active');
        showCard(0);
    }
}, 500);

// ৩. মাঝখানের তথ্য কার্ড প্রদর্শন করার ফাংশন
function showCard(index) {
    const data = tourData[index];
    
    cardImg.src = data.img;
    cardTitle.innerText = data.title;
    
    // মেইন কার্ডে শুধু বেসিক (স্টার্টার) প্রাইস দেখাবে
    cardPrice.innerText = Number(data.price).toLocaleString('bn-BD'); 
    
    // মেইন কার্ডে শুধু মূল আকর্ষণ (১ম ফ্যাসিলিটি) দেখাবে
    cardFacilities.innerHTML = `<li>${data.facilities[0]}</li>`;
    
    // নিচের ৩টি প্যাকেজের জন্য মূল নাম আপডেট
    document.getElementById('selectedPlaceTitle').innerText = `নির্বাচিত প্যাকেজ: ${data.title}`;

    const basePrice = Number(data.price);
    
    // ১. নিচে বেসিক প্যাকেজ কার্ডের ডাটা আপডেট
    document.getElementById('detailBasicPrice').innerText = basePrice.toLocaleString('bn-BD');
    document.getElementById('detailBasicFeatures').innerHTML = `
        <li>${data.facilities[0]}</li>
        <li style="color: #6b7280; text-decoration: line-through;">কোন লাঞ্চ/ডিনার সুবিধা নেই</li>
        <li style="color: #6b7280; text-decoration: line-through;">লোকাল যাতায়াত প্যাকেজ বহির্ভূত</li>
    `;

    // ২. নিচে স্ট্যান্ডার্ড প্যাকেজ কার্ডের ডাটা আপডেট (দাম + ১৫০০ টাকা)
    const standardPrice = basePrice + 1500;
    document.getElementById('detailStandardPrice').innerText = standardPrice.toLocaleString('bn-BD');
    document.getElementById('detailStandardFeatures').innerHTML = `
        <li>${data.facilities[0]}</li>
        <li>${data.facilities[1]}</li>
        <li style="color: #6b7280; text-decoration: line-through;">কোন প্রিমিয়াম ভিউ বা লাক্সারি কটেজ নেই</li>
    `;

    // ৩. নিচে প্রিমিয়াম প্যাকেজ কার্ডের ডাটা আপডেট (দাম + ৩৫০০ টাকা)
    const premiumPrice = basePrice + 3500;
    document.getElementById('detailPremiumPrice').innerText = premiumPrice.toLocaleString('bn-BD');
    document.getElementById('detailPremiumFeatures').innerHTML = `
        <li>${data.facilities[0]}</li>
        <li>${data.facilities[1]}</li>
        <li>${data.facilities[2] || "ভিআইপি ট্রান্সপোর্ট এবং ৫-স্টার হোটেল লাউঞ্জ"}</li>
    `;

    detailCard.classList.add('show');
}

// ৪. রিং ড্র্যাগ এবং সোয়াইপ হ্যান্ডলিং
function startAction(clientX, targetElement) {
    // আপডেট: ডিটেইলস কার্ড, নেভবার, প্যাকেজ সেকশন অথবা জনপ্রিয় স্থান সেকশনের ওপরে ক্লিক করলে রিং যাতে না ঘোরে
    if (
    targetElement.closest('.detail-card') || 
    targetElement.closest('.navbar') || 
    targetElement.closest('.packages-details-section') || 
    targetElement.closest('.popular-places-section') ||
    targetElement.closest('.about-us-section') // এই লাইনটি যুক্ত হলো
) return;
    isDragging = true;
    startX = clientX;
    ring.style.transition = 'none'; // ড্র্যাগ করার সময় ল্যাগ এড়াতে ট্রানজিশন অফ রাখা হয়েছে
    
    // ঘোরানো শুরু করলে কার্ডটি সাময়িকভাবে বন্ধ থাকবে যাতে স্ক্রিন পরিষ্কার দেখায়
    detailCard.classList.remove('show'); 
}

function moveAction(clientX) {
    if (!isDragging) return;
    const deltaX = clientX - startX;
    startX = clientX;
    targetRotationY += deltaX * 0.12; // ১০০ ছবির জন্য রুটেশন স্পিড অপ্টিমাইজড

    ring.style.transform = `translateZ(${defaultZoom}px) rotateX(-10deg) rotateY(${targetRotationY}deg)`;
}

function stopAction() {
    if (!isDragging) return;
    isDragging = false;
    
    // মাউস/টাচ ছাড়ার পর আবার স্মুথনেস ফিরিয়ে আনা
    ring.style.transition = 'transform 0.4s cubic-bezier(0.1, 0.8, 0.2, 1)';
    
    // ড্র্যাগ বা সোয়াইপ শেষ হওয়া মাত্রই স্ক্রিনের ঠিক মাঝখানে থাকা ছবিটি ডিটেক্ট করবে (মোবাইল ও ডেক্সটপ দুই জায়গাতেই)
    setTimeout(findCenterItem, 150);
}

// ইভেন্ট লিসেনারস (ডেস্কটপ মাউস)
document.addEventListener('mousedown', (e) => startAction(e.clientX, e.target));
document.addEventListener('mousemove', (e) => moveAction(e.clientX));
document.addEventListener('mouseup', stopAction);

// ইভেন্ট লিসেনারস (মোবাইল টাচ)
document.addEventListener('touchstart', (e) => startAction(e.touches[0].clientX, e.target), { passive: true });
document.addEventListener('touchmove', (e) => moveAction(e.touches[0].clientX), { passive: true });
document.addEventListener('touchend', stopAction);

// ৫. সার্বজনীন সেন্টার ইমেজ ডিটেকশন ফাংশন (মোবাইল ও ডেক্সটপ উভয়ের জন্য)
function findCenterItem() {
    // বর্তমান এঙ্গেলকে ৩৬০ ডিগ্রির মাঝে কনভার্ট করা
    let normalizedRotation = (-targetRotationY) % 360;
    if (normalizedRotation < 0) normalizedRotation += 360;

    let closestIndex = 0;
    let minDiff = Infinity;

    const items = document.querySelectorAll('.img-item');
    items.forEach((item, index) => {
        item.classList.remove('active');
        let itemAngle = parseFloat(item.getAttribute('data-angle'));
        
        // রিংয়ের বর্তমান অবস্থানের সাথে ইমেজের কোণের পার্থক্য বের করা
        let diff = Math.abs(normalizedRotation - itemAngle);
        if (diff > 180) diff = 360 - diff;

        // যে ছবিটির ব্যবধান সবচেয়ে কম, সেটিই একদম সেন্টারে আছে
        if (diff < minDiff) {
            minDiff = diff;
            closestIndex = index;
        }
    });

    // সেন্টারের ছবিটিতে অ্যাক্টিভ বর্ডার দেওয়া এবং তার কার্ডটি স্ক্রিনে শো করা
    items[closestIndex].classList.add('active');
    showCard(closestIndex);
}

// খালি জায়গায় বা ব্যাকগ্রাউন্ডে ক্লিক করলে কার্ড বন্ধ করার ফিচার
document.addEventListener('click', (e) => {
    // আপডেট: নেভবার, নতুন প্যাকেজ সেকশন এবং জনপ্রিয় স্থান সমূহ সেকশনে ক্লিক করলেও যেন কার্ডটি বন্ধ না হয়ে যায়
    if (
        !e.target.closest('.img-item') && 
        !e.target.closest('.detail-card') && 
        !e.target.closest('.navbar') && 
        !e.target.closest('.packages-details-section') && 
        !e.target.closest('.popular-places-section')
    ) {
        detailCard.classList.remove('show');
        document.querySelectorAll('.img-item').forEach(el => el.classList.remove('active'));
    }
});

// বাটনে ক্লিক করলে নিচে স্ক্রোল করার জন্য কোড
document.querySelectorAll('.package-opt').forEach(opt => {
    opt.addEventListener('click', () => {
        const targetType = opt.getAttribute('data-target');
        const scrollTarget = document.getElementById('packagesSection');
        
        scrollTarget.scrollIntoView({ behavior: 'smooth' });
        
        // সব কার্ড সাধারণ সাইজে নিয়ে আসা
        document.querySelectorAll('.pkg-detail-card').forEach(card => {
            card.style.transform = "scale(1)";
        });
        
        // কাঙ্ক্ষিত কার্ডটিকে সামান্য বড় (Scale) করা
        const targetCard = document.getElementById(`card-${targetType}`);
        if (targetCard) {
            setTimeout(() => {
                targetCard.style.transform = "scale(1.08) translateY(-10px)";
            }, 500); // স্ক্রোল শেষ হওয়া পর্যন্ত অপেক্ষা
        }
    });
});


// নেভিগেশন বারের "প্যাকেজ সমূহ" লিঙ্কে ক্লিক করলে স্মুথ স্ক্রোল করার কোড
document.getElementById('navPackages').addEventListener('click', function(e) {
    e.preventDefault(); // ডিফল্ট লাফিয়ে যাওয়া (jumping) বন্ধ করা হলো
    const targetSection = document.getElementById('packagesSection');
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
});

if (
    !e.target.closest('.img-item') && 
    !e.target.closest('.detail-card') && 
    !e.target.closest('.navbar') && 
    !e.target.closest('.packages-details-section') && 
    !e.target.closest('.popular-places-section') &&
    !e.target.closest('.about-us-section') // এই লাইনটি যুক্ত হলো
) {
    detailCard.classList.remove('show');
    document.querySelectorAll('.img-item').forEach(el => el.classList.remove('active'));
}

// নেভিগেশন বারের "আমাদের সম্পর্কে" লিঙ্কে ক্লিক করলে স্মুথ স্ক্রোল করার কোড
document.getElementById('navAbout').addEventListener('click', function(e) {
    e.preventDefault(); // পেজের লাফানো বা জাম্পিং বন্ধ করা হলো
    const targetSection = document.getElementById('aboutSection');
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
});