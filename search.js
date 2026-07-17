// document.addEventListener("DOMContentLoaded", () => {
//     const searchInput = document.getElementById("navbarSearchInput");
//     const suggestionsBox = document.getElementById("searchSuggestions");
//     const placesGrid = document.querySelector(".places-grid");

//     if (!searchInput || !suggestionsBox || !placesGrid) return;

//     // ১. সাজেশনের জন্য ওয়েবসাইটের কার্ডগুলো থেকে রিয়েল-টাইম ডাটা লিস্ট তৈরি করা
//     function getPlacesList() {
//         const cards = placesGrid.querySelectorAll(".place-card");
//         const list = [];
//         cards.forEach((card, index) => {
//             const name = card.querySelector("h3").textContent;
//             const location = card.querySelector(".place-loc").textContent;
//             const rating = card.querySelector(".place-tag").textContent.trim();
            
//             // প্রতিটি কার্ডে সহজে স্ক্রোল করার জন্য একটি ইউনিক আইডি দিয়ে দেওয়া
//             if (!card.id) {
//                 card.id = `place-card-${index}`;
//             }

//             list.push({
//                 id: card.id,
//                 name: name,
//                 location: location,
//                 rating: rating,
//                 element: card
//             });
//         });
//         return list;
//     }

//     // ২. কিবোর্ড টাইপ ইভেন্ট ট্র্যাকিং (সার্চ এবং লাইভ ফিল্টারিং)
//     searchInput.addEventListener("input", (e) => {
//         const query = e.target.value.trim().toLowerCase();
//         const places = getPlacesList();
        
//         // আগের সাজেশনগুলো ক্লিয়ার করা
//         suggestionsBox.innerHTML = "";

//         if (query === "") {
//             suggestionsBox.style.display = "none";
//             // খালি করে দিলে সব কার্ড আবার শো করা
//             places.forEach(item => item.element.style.display = "");
//             return;
//         }

//         // সার্চ কুয়েরির সাথে মিল রেখে ডাটা ফিল্টার করা
//         const matchedPlaces = places.filter(place => 
//             place.name.toLowerCase().includes(query) || 
//             place.location.toLowerCase().includes(query)
//         );

//         if (matchedPlaces.length > 0) {
//             suggestionsBox.style.display = "block";
            
//             // ৩. সাজেশন ড্রপডাউন তৈরি করা
//             matchedPlaces.forEach(place => {
//                 const itemDiv = document.createElement("div");
//                 itemDiv.className = "suggestion-item";
//                 itemDiv.innerHTML = `
//                     <div>
//                         <span class="suggestion-name">${place.name}</span>
//                         <span class="suggestion-loc">(${place.location.replace('📍 ', '')})</span>
//                     </div>
//                     <span class="suggestion-rating"><i class="fas fa-star"></i> ${place.rating}</span>
//                 `;

//                 // সাজেশনে ক্লিক করলে সরাসরি কার্ডে স্ক্রোল করবে এবং ফিল্টার করবে
//                 itemDiv.addEventListener("click", () => {
//                     searchInput.value = place.name;
//                     suggestionsBox.style.display = "none";

//                     // ক্লিক করা কার্ড বাদে বাকিগুলো সাময়িকভাবে হাইড করা
//                     places.forEach(p => {
//                         if (p.id === place.id) {
//                             p.element.style.display = "";
//                             // স্মুথ স্ক্রোল করে কার্ডের কাছে নিয়ে যাওয়া
//                             p.element.scrollIntoView({ behavior: "smooth", block: "center" });
                            
//                             // কার্ডে একটি সাময়িক ফ্ল্যাশ/গ্লো ইফেক্ট দেওয়া
//                             p.element.style.outline = "2px solid #a855f7";
//                             p.element.style.boxShadow = "0 0 20px rgba(168, 85, 247, 0.6)";
//                             setTimeout(() => {
//                                 p.element.style.outline = "";
//                                 p.element.style.boxShadow = "";
//                             }, 2000);
//                         } else {
//                             p.element.style.display = "none";
//                         }
//                     });
//                 });

//                 suggestionsBox.appendChild(itemDiv);
//             });
//         } else {
//             // যদি কিছুই না মেলে
//             suggestionsBox.style.display = "block";
//             suggestionsBox.innerHTML = `
//                 <div class="suggestion-item" style="cursor: default; justify-content: center; color: rgba(255,255,255,0.5);">
//                     কোনো স্থান পাওয়া যায়নি
//                 </div>
//             `;
//         }
//     });

//     // ৪. ইনপুটের বাইরে কোথাও ক্লিক করলে সাজেশন বক্স বন্ধ হয়ে যাওয়া
//     document.addEventListener("click", (e) => {
//         if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
//             suggestionsBox.style.display = "none";
//         }
//     });
// });

























document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("navbarSearchInput");
    const suggestionsBox = document.getElementById("searchSuggestions");

    if (!searchInput || !suggestionsBox) return;

    // ১. পুরো পেজ থেকে সব কার্ড খুঁজে বের করা
    function getPlacesList() {
        // querySelectorAll দিয়ে পুরো ডকুমেন্টের সব কার্ড সিলেক্ট করা হয়েছে
        const cards = document.querySelectorAll(".place-card");
        const list = [];
        cards.forEach((card, index) => {
            const name = card.querySelector("h3") ? card.querySelector("h3").textContent : "";
            const location = card.querySelector(".place-loc") ? card.querySelector(".place-loc").textContent : "";
            const rating = card.querySelector(".place-tag") ? card.querySelector(".place-tag").textContent.trim() : "০";
            
            if (!card.id) {
                card.id = `place-card-${index}`;
            }

            list.push({
                id: card.id,
                name: name,
                location: location,
                rating: rating,
                element: card
            });
        });
        return list;
    }

    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.trim().toLowerCase();
        const allPlaces = getPlacesList(); // এখন সব সেকশনের কার্ড ডাটা আসবে
        
        suggestionsBox.innerHTML = "";

        if (query === "") {
            suggestionsBox.style.display = "none";
            allPlaces.forEach(item => item.element.style.display = "");
            return;
        }

        const matchedPlaces = allPlaces.filter(place => 
            place.name.toLowerCase().includes(query) || 
            place.location.toLowerCase().includes(query)
        );

        if (matchedPlaces.length > 0) {
            suggestionsBox.style.display = "block";
            matchedPlaces.forEach(place => {
                const itemDiv = document.createElement("div");
                itemDiv.className = "suggestion-item";
                itemDiv.innerHTML = `
                    <div>
                        <span class="suggestion-name">${place.name}</span>
                        <span class="suggestion-loc">(${place.location.replace('📍 ', '')})</span>
                    </div>
                    <span class="suggestion-rating"><i class="fas fa-star"></i> ${place.rating}</span>
                `;

                itemDiv.addEventListener("click", () => {
                    searchInput.value = place.name;
                    suggestionsBox.style.display = "none";

                    // পুরো পেজের কার্ডগুলোর ওপর অপারেশন
                    allPlaces.forEach(p => {
                        // কার্ডটি যে সেকশনেই থাকুক, তা দৃশ্যমান করা
                        p.element.style.display = (p.id === place.id) ? "" : "none";
                        
                        if (p.id === place.id) {
                            p.element.scrollIntoView({ behavior: "smooth", block: "center" });
                            p.element.style.outline = "2px solid #a855f7";
                            p.element.style.boxShadow = "0 0 20px rgba(168, 85, 247, 0.6)";
                            setTimeout(() => {
                                p.element.style.outline = "";
                                p.element.style.boxShadow = "";
                            }, 2000);
                        }
                    });
                });
                suggestionsBox.appendChild(itemDiv);
            });
        } else {
            suggestionsBox.style.display = "block";
            suggestionsBox.innerHTML = `<div class="suggestion-item" style="cursor: default; justify-content: center; color: rgba(255,255,255,0.5);">কোনো স্থান পাওয়া যায়নি</div>`;
        }
    });

    document.addEventListener("click", (e) => {
        if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
            suggestionsBox.style.display = "none";
        }
    });
});





searchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    
    if (query === "") {
        // সার্চ খালি থাকলে সব কার্ড আবার রেন্ডার করার ফাংশন লাগবে
        return; 
    }

    const foundPlace = allPlacesData.find(p => 
        p.name.toLowerCase().includes(query)
    );

    if (foundPlace) {
        renderCard(foundPlace); // কার্ডটি তৈরি করে স্ক্রিনে দেখাবে
    } else {
        document.querySelector(".places-grid").innerHTML = "<p>কোনো স্থান পাওয়া যায়নি</p>";
    }
});