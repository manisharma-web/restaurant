
let cart = [];

// WhatsApp number: country code 91 ke saath
const WHATSAPP_NUMBER = "917073621379";

function toggleMenu() {
    document.getElementById('navbar').classList.toggle('active');
}

function closeMenu() {
    document.getElementById('navbar').classList.remove('active');
}

function scrollToBill() {
    const bill = document.getElementById('bill-section');
    if (bill) {
        bill.scrollIntoView({ behavior: 'smooth' });
    }
}

function addToCart(name, price, personsPerUnit) {
    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({
            name,
            price,
            qty: 1,
            persons: personsPerUnit
        });
    }

    updateCartUI();
}

function changeQty(index, delta) {
    if (!cart[index]) return;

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

    let subTotal = 0;
    let totalPeople = 0;

    cartList.innerHTML = '';

    // Empty cart
    if (cart.length === 0) {
        cartList.innerHTML =
            '<li class="empty-msg">Abhi koi Thali ya Pack add nahi kiya gaya hai...</li>';

        personsSpan.innerText = "0";
        modeSpan.innerText = "-";
        totalSpan.innerText = "0";

        noticeBox.className = "notice-box info-notice";
        noticeBox.innerText =
            "ℹ️ ₹500 se upar ke order par Free Home Delivery milegi.";

        if (mobileBar) {
            mobileBar.style.display = "none";
        }

        return;
    }

    // Cart items
    cart.forEach((item, index) => {
        let itemTotal = item.price * item.qty;
        let itemPeople = item.persons * item.qty;

        subTotal += itemTotal;
        totalPeople += itemPeople;

        cartList.innerHTML += `
            <li>
                <div>
                    <strong>${item.name}</strong><br>
                    <small>
                        ₹${item.price} x ${item.qty}
                        (${itemPeople} Log) = ₹${itemTotal}
                    </small>
                </div>

                <div class="qty-controls">
                    <button class="qty-btn"
                        onclick="changeQty(${index}, -1)">-</button>

                    <span>${item.qty}</span>

                    <button class="qty-btn"
                        onclick="changeQty(${index}, 1)">+</button>
                </div>
            </li>
        `;
    });

    // Update total and persons
    personsSpan.innerText = totalPeople;
    totalSpan.innerText = subTotal;

    // Delivery calculation
    if (subTotal >= 500) {
        modeSpan.innerText = "🛵 Free Home Delivery";
        modeSpan.style.color = "#1e8449";

        noticeBox.className = "notice-box delivery-notice";
        noticeBox.innerText =
            "✅ Badhai ho! Aapke order par FREE Home Delivery uplabdh hai.";

    } else {
        modeSpan.innerText = "🏪 Dukaan se Pickup (Takeaway)";
        modeSpan.style.color = "#922b21";

        noticeBox.className = "notice-box pickup-notice";
        noticeBox.innerText =
            "⚠️ Delivery ke liye ₹" + (500 - subTotal) +
            " ka item aur jodein. Abhi sirf Pickup milega.";
    }

    // Mobile cart bar (if available)
    if (mobileBar) {
        mobileBar.style.display =
            window.innerWidth <= 850 ? "flex" : "none";
    }

    if (mobileCount) {
        mobileCount.innerText = `${totalPeople} Log`;
    }

    if (mobileTotal) {
        mobileTotal.innerText = subTotal;
    }
}

// WhatsApp order
function placeOrderWhatsApp() {

    if (cart.length === 0) {
        alert("Kripya pehle Thali ya Family Pack select karein!");
        return;
    }

    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const note = document.getElementById('cust-note').value.trim();

    if (!name || !phone || !address) {
        alert("Kripya apna Naam, Mobile Number aur Address/Pickup bharein!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Kripya 10 digit ka valid Mobile Number bharein!");
        return;
    }

    let grandTotal = 0;
    let totalGuests = 0;

    let message = `🍲 *NAYA ORDER - PAPA KI RASOI*\n`;
    message += `================================\n\n`;

    message += `👤 *Customer Name:* ${name}\n`;
    message += `📞 *Customer Phone:* ${phone}\n`;

    cart.forEach((item, i) => {
        grandTotal += item.price * item.qty;
        totalGuests += item.persons * item.qty;
    });

    let orderType = grandTotal >= 500
        ? "🛵 FREE Home Delivery"
        : "🏪 Dukaan Se Pickup (Takeaway)";

    message += `🚚 *Order Type:* ${orderType}\n`;
    message += `📍 *Address / Pickup:* ${address}\n`;

    if (note) {
        message += `📝 *Choice / Time:* ${note}\n`;
    }

    message += `\n================================\n`;
    message += `🍱 *SELECTED THALI / PACKS*\n\n`;

    cart.forEach((item, i) => {
        let itemTotal = item.price * item.qty;
        let people = item.persons * item.qty;

        message += `${i + 1}. ${item.name}\n`;
        message += `   Quantity: ${item.qty}\n`;
        message += `   Persons: ${people} Log\n`;
        message += `   Amount: ₹${itemTotal}\n\n`;
    });

    message += `================================\n`;
    message += `👥 *TOTAL PERSONS:* ${totalGuests} Log\n`;
    message += `💰 *GRAND TOTAL: ₹${grandTotal}*\n`;
    message += `================================\n\n`;
    message += `Kripya mera order confirm karein! 🙏`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
}

// Party / Catering Booking
function bookPartyWhatsApp() {

    let message =
        `🎉 *BADI PARTY / BULK ORDER - PAPA KI RASOI*\n\n` +
        `Namaste! Mujhe 20 se 200 logon ke function ke liye ` +
        `Bati, Bafla, Kadhi, Dal, Besan Gatte, Matar Paneer, ` +
        `Pulao aur Fruit Cream ke catering package ke bare mein ` +
        `baat karni hai.\n\nKripya mujhe details batayein. 🙏`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
}

// Update mobile bar when screen size changes
window.addEventListener('resize', function () {
    const mobileBar = document.getElementById('mobile-cart-bar');

    if (mobileBar) {
        mobileBar.style.display =
            cart.length > 0 && window.innerWidth <= 850
                ? "flex"
                : "none";
    }
});
