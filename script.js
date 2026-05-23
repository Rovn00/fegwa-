const products = [
    {
        title: "Ключ subnatica",
        category: "game",
        price: 1067,
        img: "images/subnatica.jpg",
        text: "Цифровой ключ для активации игры."
    },
    {
        title: "fnaf2",
        category: "game",
        price: 670,
        img: "images/fnaf.jpg",
        text: "ключ хоррор игры"
    },
    {
        title: "Xbox GamePass 1 месяц",
        category: "sub",
        price: 799,
        img: "images/xbox.jpg",
        text: "Подписка Xbox"
    },
    {
        title: "Apple Music 1 месяц",
        category: "sub",
        price: 599,
        img: "images/apple.jpg",
        text: "подписка на стриминг музыки"
    },
    {
        title: "Пополнение Steam",
        category: "pay",
        price: 1000,
        img: "images/steam.jpg",
        text: "Пополнение баланса аккаунта steam"
    },
    {
        title: "500голды standoff2",
        category: "pay",
        price: 450,
        img: "images/gold.jpg",
        text: "голда для стандофа"
    }
];

const slides = [
    {
        title: "Скидка на подписки",
        text: "До конца недели подписки дешевле на 15%."
    },
    {
        title: "Быстрая доставка",
        text: "Код отправляется на почту сразу же после оформления заявки."
    },
    {
        title: "самые низкие цены",
        text: "наш магазин предлагает самые низкие цены на всем рынке потому что мы лучшие."
    }
];

const productsBox = document.getElementById("products");
const tabs = document.getElementById("tabs");
const cartList = document.getElementById("cartList");
const totalPrice = document.getElementById("totalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");

const themeBtn = document.getElementById("themeBtn");
const heroCard = document.getElementById("heroCard");

const modal = document.getElementById("modal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const slideTitle = document.getElementById("slideTitle");
const slideText = document.getElementById("slideText");

const accordion = document.getElementById("accordion");

const supportForm = document.getElementById("supportForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");
const formMessage = document.getElementById("formMessage");

let currentCategory = "all";
let cart = [];
let slideIndex = 0;

function showProducts() {
    productsBox.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        const product = products[i];

        if (currentCategory !== "all" && product.category !== currentCategory) {
            continue;
        }

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img class="product-img" src="${product.img}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.text}</p>
            <p class="price">${product.price} ₽</p>
            <button class="btn blue-btn add-btn" type="button" data-index="${i}">В корзину</button>
        `;

        productsBox.append(card);
    }
}

function showCart() {
    cartList.innerHTML = "";
    let sum = 0;

    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        sum = sum + item.price;

        const li = document.createElement("li");
        li.textContent = `${item.title} — ${item.price} ₽`;
        cartList.append(li);
    }

    totalPrice.textContent = sum;
}

function showSlide() {
    slideTitle.textContent = slides[slideIndex].title;
    slideText.textContent = slides[slideIndex].text;
}

function changeSlide(direction) {
    slideIndex = slideIndex + direction;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }

    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }

    showSlide();
}

function openModal() {
    modal.classList.remove("hidden");
}

function closeModal() {
    modal.classList.add("hidden");
}

tabs.addEventListener("click", function (event) {
    const clickedTab = event.target.closest(".tab");

    if (clickedTab === null) {
        return;
    }

    const allTabs = document.querySelectorAll(".tab");
    for (let i = 0; i < allTabs.length; i++) {
        allTabs[i].classList.remove("active");
    }

    clickedTab.classList.add("active");

    currentCategory = clickedTab.getAttribute("data-category");

    showProducts();
});

productsBox.addEventListener("click", function (event) {
    const addButton = event.target.closest(".add-btn");

    if (addButton === null) {
        return;
    }

    const index = Number(addButton.getAttribute("data-index"));

    cart.push(products[index]);

    showCart();
});

clearCartBtn.addEventListener("click", function () {
    cart = [];
    showCart();
});

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Светло";
    } else {
        themeBtn.textContent = "Тёмно";
    }
});

heroCard.addEventListener("mouseenter", function () {
    heroCard.classList.add("active");
});

heroCard.addEventListener("mouseleave", function () {
    heroCard.classList.remove("active");
});

openModalBtn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeModal();
    }
});

nextBtn.addEventListener("click", function () {
    changeSlide(1);
});

prevBtn.addEventListener("click", function () {
    changeSlide(-1);
});

accordion.addEventListener("click", function (event) {
    const title = event.target.closest(".accordion-title");

    if (title === null) {
        return;
    }

    const item = title.closest(".accordion-item");

    item.classList.toggle("open");
});

supportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    nameInput.classList.remove("error");
    emailInput.classList.remove("error");
    messageInput.classList.remove("error");

    let hasError = false;

    if (nameInput.value.trim() === "") {
        nameInput.classList.add("error");
        hasError = true;
    }

    if (emailInput.value.trim() === "" || !emailInput.value.includes("@")) {
        emailInput.classList.add("error");
        hasError = true;
    }

    if (messageInput.value.trim() === "") {
        messageInput.classList.add("error");
        hasError = true;
    }

    if (hasError) {
        formMessage.textContent = "заполните все поля и проверьте email.";
        formMessage.style.color = "#cc0000";
        return;
    }

    formMessage.textContent = "Жалоба отправлена. Мы скоро ответим.";
    formMessage.style.color = "#168a2f";
    supportForm.reset();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeModal();
    }

    if (event.key === "ArrowRight") {
        changeSlide(1);
    }

    if (event.key === "ArrowLeft") {
        changeSlide(-1);
    }

    if (event.key.toLowerCase() === "g") {
        heroCard.classList.toggle("active");
    }
});

showProducts();
showCart();
showSlide();
