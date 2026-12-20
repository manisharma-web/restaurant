let cart = [];

// YAHAN APNA WHATSAPP NUMBER DALEIN (91 ke saath, bina + lagaye)
const WHATSAPP_NUMBER = "917073621379"; 

function toggleMenu() {
    document.getElementById('navbar').classList.toggle('active');
}

function closeMenu() {
    document.getElementById('navbar').classList.remove('active');
}

function scrollToBill() {
    document.getElementById('bill-section').scrollIntoView({ behavior: 'smooth' });
}

function addToCart(name, price, personsPerUnit) {
    let existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ name: name, price: price, qty: 1, persons: personsPerUnit });
    }
    updateCartUI();
}

function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

function updateCartUI() {
    const cartList = document.getElementById('cart-items');
    const personsSpan = document.getElementById('total-persons');
    const modeSpan = document.getElementById('order-mode');
    const totalSpan = document.getElementById('total-amount');
    const noticeBox = document.getElementById('delivery-notice');
    
    const mobileBar = document.getElementById('mobile-cart-bar');
    const mobileCount = document.getElementById('mobile-item-count');
    const mobileTotal = document.getElementById('mobile-total');

    cartList.innerHTML = '';
    let subTotal = 0;
    let totalPeople = 0;

    if (cart.length === 0) {
        cartList.innerHTML = '<li class="empty-msg">Abhi koi Thali ya Pack add nahi kiya gaya hai...</li>';
        mobileBar.style.display = 'none';
        personsSpan.innerText = "0";
        modeSpan.innerText = "-";
        totalSpan.innerText = "0";
        noticeBox.className = "notice-box info-notice";
        noticeBox.innerText = "ℹ️ ₹500 se upar ke order par Free Home Delivery milegi.";
        return;
    }

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.qty;
        let itemPeople = item.persons * item.qty;
        subTotal += itemTotal;
        totalPeople += itemPeople;

        cartList.innerHTML += `
            <li>
                <div>
                    <strong>${item.name}</strong><br>
                    <small>₹${item.price} x ${item.qty} (${itemPeople} Log) = ₹${itemTotal}</small>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                </div>
            </li>
        `;
    });

    if (window.innerWidth <= 850) {
        mobileBar.style.display = 'flex';
    }

    // Delivery vs Pickup Logic (₹500 minimum for delivery)
    if (subTotal >= 500) {
        modeSpan.innerText = "🛵 Free Home Delivery";
        modeSpan.style.color = "#1e8449";
        noticeBox.className = "notice-box delivery-notice";
        noticeBox.innerText = "✅ Badhai ho! Aapke order par FREE Home Delivery uplabdh hai.";
    } else {
        modeSpan.innerText = "🏪 Dukaan se Pickup (Takeaway)";
        modeSpan.style.color = "#922b21";
        noticeBox.className = "notice-box pickup-notice";
        noticeBox.innerText = "⚠️ ₹500 se kam order par sirf Dukaan se Pickup (Takeaway) milega. Delivery ke liye ₹" + (500 - subTotal) + " ka item aur jodein.";
    }

    personsSpan.innerText = totalPeople;
    totalSpan.innerText = subTotal;
    mobileCount.innerText = `${totalPeople} Log`;
    mobileTotal.innerText = subTotal;
}

function placeOrderWhatsApp() {
    if (cart.length === 0) {
        alert("Kripya pehle 1 Log ki Thali ya 4 Logon ka Box select karein!");
        return;
    }

    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const note = document.getElementById('cust-note').value.trim();

    if (!name || !phone || !address) {
        alert("Kripya apna Naam, Mobile Number aur Address/Pickup zaroor bharein!");
        return;
    }

    let grandTotal = 0;
    let totalGuests = 0;

    cart.forEach(item => {
        grandTotal += item.price * item.qty;
        totalGuests += item.persons * item.qty;
    });

    let orderType = (grandTotal >= 500) ? "🛵 FREE Home Delivery" : "🏪 Dukaan Se Pickup (Takeaway)";

    let message = `*🍲 NAYA ORDER - PAPA KI RASOI*\n`;
    message += `==============================\n`;
    message += `*👤 Customer:* ${name}\n`;
    message += `*📞 Phone:* ${phone}\n`;
    message += `*🚚 Order Type:* ${orderType}\n`;
    message += `*📍 Address / Pickup:* ${address}\n`;
    if (note) {
        message += `*📝 Choice / Time:* ${note}\n`;
    }
    message += `==============================\n`;
    message += `*🍱 SELECTED THALI / PACKS:*\n`;

    cart.forEach((item, i) => {
        let itemTotal = item.price * item.qty;
        let people = item.persons * item.qty;
        message += `${i + 1}. ${item.name} x ${item.qty} (${people} Log) = ₹${itemTotal}\n`;
    });

    message += `------------------------------\n`;
    message += `*👥 Kul Log:* ${totalGuests} Log\n`;
    message += `*💰 GRAND TOTAL: ₹${grandTotal}*\n`;
    message += `==============================\n`;
    message += `Kripya mera order confirm karein!`;

    
const whatsappURL = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


    window.open(whatsappURL, '_blank');
}

function bookPartyWhatsApp() {
    let message = `*🎉 BADI PARTY / BULK ORDER - PAPA KI RASOI*\n\nNamaste! Mujhe 20 se 200 logon ke function ke liye Bati, Bafla, Kadhi, Dal, Besan Gatte, Matar Paneer, Pulao aur Fruit Cream ke catering package ke bare mein baat karni hai.`;
    
const whatsappURL = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
}
