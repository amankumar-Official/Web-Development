function safeGetJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function normalizeStoredBookings() {
    const bookings = safeGetJSON("bookings", {});
    if (!bookings || typeof bookings !== "object" || Array.isArray(bookings)) {
        localStorage.setItem("bookings", JSON.stringify({}));
        return;
    }

    const cleaned = {};
    for (const key of Object.keys(bookings)) {
        if (!key || key === "null" || key === "undefined" || key.trim() === "") {
            continue;
        }
        const cleanKey = key.trim().toLowerCase();
        if (!Array.isArray(bookings[key])) {
            continue;
        }
        if (!cleaned[cleanKey]) cleaned[cleanKey] = [];

        bookings[key].forEach(b => {
            if (b && b.bookingID && b.name) {
                cleaned[cleanKey].push(b);
            }
        });
    }

    localStorage.setItem("bookings", JSON.stringify(cleaned));
}

function getTodayDateString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function generateBookingID() {
    return "GA-" + Math.floor(100000 + Math.random() * 900000);
}

function calculateFare(guests, place) {
    const usdToInr = 84;
    const fareUSD = {
        mumbai: 100,
        hawaii: 110,
        sydney: 80,
        paris: 100,
        tokyo: 90,
        egypt: 90
    };
    const key = (place || "").trim().toLowerCase();
    return (fareUSD[key] || 120) * usdToInr * guests;
}

function updateHeaderUser() {
    const user = (localStorage.getItem("loggedInUser") || "").trim().toLowerCase();
    const loginIcon = document.getElementById("login-btn");
    const logoutIcon = document.getElementById("logout-icon");
    const myBookingsLink = document.getElementById("myBookingsLink");

    if (logoutIcon) {
        logoutIcon.style.display = user ? "inline-block" : "none";
        logoutIcon.title = user ? `Logout (${user})` : "Logout";
    }
    if (loginIcon) {
        loginIcon.style.display = user ? "none" : "inline-block";
    }
    if (myBookingsLink) {
        myBookingsLink.style.display = user ? "inline-block" : "none";
    }
}

function initHeaderNavigation() {
    const searchBtn = document.querySelector("#search-btn");
    const searchBar = document.querySelector(".search-bar-container");
    const formBtn = document.querySelector("#login-btn");
    const loginFormContainer = document.querySelector(".login-form-container");
    const formClose = document.querySelector("#form-close");
    const menu = document.querySelector("#menu-bar");
    const navbar = document.querySelector(".navbar");
    const logoutIcon = document.getElementById("logout-icon");

    window.addEventListener("scroll", () => {
        if (searchBtn) searchBtn.classList.remove("fa-times");
        if (searchBar) searchBar.classList.remove("active");
        if (menu) menu.classList.remove("fa-times");
        if (navbar) navbar.classList.remove("active");
    });

    if (menu && navbar) {
        menu.addEventListener("click", () => {
            menu.classList.toggle("fa-times");
            navbar.classList.toggle("active");
        });
    }

    if (searchBtn && searchBar) {
        searchBtn.addEventListener("click", () => {
            searchBtn.classList.toggle("fa-times");
            searchBar.classList.toggle("active");
            const searchInput = document.getElementById("search-bar");
            if (searchBar.classList.contains("active") && searchInput) {
                searchInput.focus();
            }
        });
    }

    if (formBtn && loginFormContainer) {
        formBtn.addEventListener("click", () => {
            loginFormContainer.classList.add("active");
        });
    }

    if (formClose && loginFormContainer) {
        formClose.addEventListener("click", () => {
            loginFormContainer.classList.remove("active");
        });
    }

    if (logoutIcon) {
        logoutIcon.addEventListener("click", () => {
            localStorage.removeItem("loggedInUser");
            updateHeaderUser();
            if (document.getElementById("bookingList")) {
                loadBookings();
            }
            alert("Logged out successfully!");
        });
    }

    document.querySelectorAll('[role="button"][tabindex="0"]').forEach(el => {
        el.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                el.click();
            }
        });
    });

    updateHeaderUser();
}

function initVideoSlider() {
    const videoBtns = document.querySelectorAll(".vid-btn");
    const videoSlider = document.querySelector("#video-slider");
    if (!videoBtns.length || !videoSlider) return;

    videoBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const activeBtn = document.querySelector(".controls .active");
            if (activeBtn) activeBtn.classList.remove("active");
            btn.classList.add("active");
            const src = btn.getAttribute("data-src");
            if (src) {
                videoSlider.src = src;
                videoSlider.play().catch(() => {});
            }
        });
    });
}

function initSwipers() {
    if (typeof Swiper === "undefined") return;

    if (document.querySelector(".review-slider")) {
        new Swiper(".review-slider", {
            spaceBetween: 20,
            loop: true,
            autoplay: { delay: 2500 },
            breakpoints: {
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    if (document.querySelector(".brand-slider")) {
        new Swiper(".brand-slider", {
            spaceBetween: 20,
            loop: true,
            autoplay: { delay: 2500 },
            breakpoints: {
                450: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                991: { slidesPerView: 4 },
                1200: { slidesPerView: 5 }
            }
        });
    }
}

function initPackageSearch() {
    const searchForm = document.querySelector(".search-bar-container");
    const searchInput = document.getElementById("search-bar");
    const packagesSection = document.getElementById("packages");
    const packageBoxes = document.querySelectorAll("#packages .box-container .box");

    if (!searchForm || !searchInput || !packagesSection || !packageBoxes.length) return;

    let emptyMsg = document.getElementById("noPackagesMsg");
    if (!emptyMsg) {
        emptyMsg = document.createElement("p");
        emptyMsg.id = "noPackagesMsg";
        emptyMsg.className = "no-results-msg";
        emptyMsg.textContent = "No matching travel packages found.";
        emptyMsg.style.display = "none";
        const boxContainer = packagesSection.querySelector(".box-container");
        if (boxContainer) {
            boxContainer.insertAdjacentElement("afterend", emptyMsg);
        }
    }

    const filterPackages = () => {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        packageBoxes.forEach(box => {
            const text = box.textContent.toLowerCase();
            const matches = !query || text.includes(query);
            box.style.display = matches ? "" : "none";
            if (matches) visibleCount++;
        });

        emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
    };

    searchInput.addEventListener("input", filterPackages);
    searchForm.addEventListener("submit", e => {
        e.preventDefault();
        filterPackages();
        packagesSection.scrollIntoView({ behavior: "smooth" });
    });
}

function initAuthForms() {
    const loginFormContainer = document.querySelector(".login-form-container");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const showRegister = document.getElementById("showRegister");
    const showLogin = document.getElementById("showLogin");

    if (!loginForm || !registerForm) return;

    if (showRegister) {
        showRegister.addEventListener("click", e => {
            e.preventDefault();
            loginForm.style.display = "none";
            registerForm.style.display = "block";
        });
    }

    if (showLogin) {
        showLogin.addEventListener("click", e => {
            e.preventDefault();
            registerForm.style.display = "none";
            loginForm.style.display = "block";
        });
    }

    registerForm.addEventListener("submit", e => {
        e.preventDefault();

        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const pass = document.getElementById("regPassword").value.trim();

        if (!email || !pass) {
            alert("Fill all fields!");
            return;
        }

        const users = safeGetJSON("users", []);
        if (users.find(u => u.email === email)) {
            alert("Account already exists!");
            return;
        }

        users.push({ email, password: pass });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");
        registerForm.reset();
        if (showLogin) showLogin.click();
    });

    loginForm.addEventListener("submit", e => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const pass = document.getElementById("loginPassword").value.trim();

        const users = safeGetJSON("users", []);
        const user = users.find(u => u.email === email && u.password === pass);

        if (!user) {
            alert("Invalid email or password!");
            return;
        }

        localStorage.setItem("loggedInUser", email);
        alert("Login successful!");
        loginForm.reset();
        if (loginFormContainer) loginFormContainer.classList.remove("active");
        updateHeaderUser();
    });
}

function initBookingFlow() {
    const bookingForm = document.getElementById("bookingForm");
    const guestInput = document.getElementById("guestCount");
    const extraPassContainer = document.getElementById("extraPassengers");
    const arrivalInput = document.getElementById("arrivalDate");
    const leavingInput = document.getElementById("leavingDate");
    const bookingSummary = document.getElementById("bookingSummary");
    const bsClose = document.getElementById("bsClose");
    const downloadPDF = document.getElementById("downloadPDF");
    const loginFormContainer = document.querySelector(".login-form-container");

    document.querySelectorAll(".book-package").forEach(btn => {
        btn.addEventListener("click", e => {
            e.preventDefault();
            const placeInput = document.getElementById("placeName");
            const bookSection = document.querySelector("#book");
            if (placeInput) placeInput.value = btn.dataset.place || "";
            if (bookSection) bookSection.scrollIntoView({ behavior: "smooth" });
        });
    });

    if (!bookingForm || !guestInput || !extraPassContainer) return;

    const today = getTodayDateString();
    if (arrivalInput) {
        arrivalInput.min = today;
        arrivalInput.addEventListener("change", () => {
            if (leavingInput) {
                leavingInput.min = arrivalInput.value || today;
            }
        });
    }
    if (leavingInput) {
        leavingInput.min = today;
    }

    const syncExtraPassengerInputs = () => {
        const existingValues = Array.from(
            extraPassContainer.querySelectorAll("input")
        ).map(input => input.value);

        const parsed = parseInt(guestInput.value, 10);
        const total = Number.isNaN(parsed) ? 1 : Math.max(1, parsed);

        extraPassContainer.replaceChildren();
        for (let i = 2; i <= total; i++) {
            const wrapper = document.createElement("div");
            wrapper.className = "inputBox extra-passenger-input";

            const heading = document.createElement("h4");
            heading.textContent = `Passenger ${i} Name`;

            const input = document.createElement("input");
            input.type = "text";
            input.placeholder = `passenger ${i} name`;
            input.value = existingValues[i - 2] || "";

            wrapper.append(heading, input);
            extraPassContainer.appendChild(wrapper);
        }
    };

    guestInput.addEventListener("input", syncExtraPassengerInputs);

    bookingForm.addEventListener("submit", e => {
        e.preventDefault();

        const currentUser = (localStorage.getItem("loggedInUser") || "").trim().toLowerCase();
        if (!currentUser) {
            alert("You must login before booking!");
            if (loginFormContainer) loginFormContainer.classList.add("active");
            return;
        }

        const name = document.getElementById("mainName").value.trim();
        const place = document.getElementById("placeName").value.trim();
        const rawGuests = parseInt(guestInput.value, 10);
        const guests = Number.isNaN(rawGuests) ? 1 : rawGuests;
        const arrival = arrivalInput ? arrivalInput.value : "";
        const leaving = leavingInput ? leavingInput.value : "";

        if (!name || !place || !arrival || !leaving) {
            alert("Please fill all fields.");
            return;
        }

        if (guests < 1) {
            alert("Number of guests must be at least 1.");
            return;
        }

        if (arrival < getTodayDateString()) {
            alert("Arrival date cannot be in the past.");
            return;
        }

        if (leaving < arrival) {
            alert("Leaving date must be on or after the arrival date.");
            return;
        }

        const extraNames = Array.from(extraPassContainer.querySelectorAll("input"))
            .map(input => input.value.trim())
            .filter(val => val !== "");

        const fare = calculateFare(guests, place);
        const bookingID = generateBookingID();

        document.getElementById("sumID").textContent = bookingID;
        document.getElementById("sumName").textContent = name;
        document.getElementById("sumPlace").textContent = place;
        document.getElementById("sumArrival").textContent = arrival;
        document.getElementById("sumLeaving").textContent = leaving;
        document.getElementById("sumFare").textContent = "₹" + fare.toLocaleString("en-IN");

        const passengerTextRow = document.getElementById("passengerTextRow");
        const passengerText = document.getElementById("passengerText");
        if (passengerTextRow && passengerText) {
            if (extraNames.length > 0) {
                passengerTextRow.style.display = "block";
                passengerText.textContent = extraNames.join(", ");
            } else {
                passengerTextRow.style.display = "none";
                passengerText.textContent = "";
            }
        }

        if (bookingSummary) {
            bookingSummary.style.display = "block";
            bookingSummary.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }

        const allBookings = safeGetJSON("bookings", {});
        if (!Array.isArray(allBookings[currentUser])) {
            allBookings[currentUser] = [];
        }

        allBookings[currentUser].push({
            bookingID,
            name,
            place,
            guests,
            extraPassengers: extraNames,
            arrival,
            leaving,
            fare
        });

        localStorage.setItem("bookings", JSON.stringify(allBookings));
    });

    if (bsClose && bookingSummary) {
        bsClose.addEventListener("click", () => {
            bookingSummary.style.display = "none";
        });
    }

    if (downloadPDF) {
        downloadPDF.addEventListener("click", () => {
            const ticket = document.querySelector(".ticket-container");
            if (!ticket || typeof html2canvas === "undefined" || typeof jspdf === "undefined") {
                alert("PDF library failed to load. Please check your internet connection.");
                return;
            }

            html2canvas(ticket).then(canvas => {
                const imgData = canvas.toDataURL("image/png");
                const pdf = new jspdf.jsPDF("p", "mm", "a4");
                const width = pdf.internal.pageSize.getWidth();
                const height = (canvas.height * width) / canvas.width;
                const idText = (document.getElementById("sumID")?.textContent || "").trim();
                const filename = idText ? `GOanywhere_${idText}.pdf` : "My_Ticket.pdf";

                pdf.addImage(imgData, "PNG", 0, 0, width, height);
                pdf.save(filename);
            });
        });
    }
}

function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", e => {
        e.preventDefault();

        const name = document.getElementById("cName").value.trim();
        const email = document.getElementById("cEmail").value.trim();
        const number = document.getElementById("cNumber").value.trim();
        const subject = document.getElementById("cSubject").value.trim();
        const message = document.getElementById("cMessage").value.trim();

        if (!name || !email || !number || !subject || !message) {
            alert("Please fill all fields!");
            return;
        }

        if (number.replace(/\D/g, "").length < 7) {
            alert("Please enter a valid contact number.");
            return;
        }

        const inquiries = safeGetJSON("contactMessages", []);
        inquiries.push({
            name,
            email,
            number,
            subject,
            message,
            submittedAt: new Date().toISOString()
        });
        localStorage.setItem("contactMessages", JSON.stringify(inquiries));

        alert("Message sent successfully!");
        contactForm.reset();
    });
}

function createBookingField(label, value) {
    const row = document.createElement("p");
    row.className = "booking-detail";
    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;
    row.appendChild(strong);
    row.appendChild(document.createTextNode(value));
    return row;
}

function loadBookings() {
    const list = document.getElementById("bookingList");
    if (!list) return;

    list.replaceChildren();

    const user = (localStorage.getItem("loggedInUser") || "").trim().toLowerCase();
    const allBookings = safeGetJSON("bookings", {});

    if (!user) {
        const box = document.createElement("div");
        box.className = "empty-bookings";
        const msg = document.createElement("p");
        msg.textContent = "Please login on the home page to view your bookings.";
        const link = document.createElement("a");
        link.href = "index.html";
        link.className = "btn";
        link.textContent = "Go to Home";
        box.append(msg, link);
        list.appendChild(box);
        return;
    }

    const userBookings = Array.isArray(allBookings[user]) ? allBookings[user] : [];
    if (userBookings.length === 0) {
        const box = document.createElement("div");
        box.className = "empty-bookings";
        const msg = document.createElement("p");
        msg.textContent = "No bookings available yet.";
        const link = document.createElement("a");
        link.href = "index.html#book";
        link.className = "btn";
        link.textContent = "Book a Trip";
        box.append(msg, link);
        list.appendChild(box);
        return;
    }

    userBookings.forEach((b, index) => {
        const card = document.createElement("div");
        card.className = "booking-box";

        const title = document.createElement("h3");
        title.textContent = `Booking ${index + 1}`;
        card.appendChild(title);

        if (b.bookingID) card.appendChild(createBookingField("Booking ID", b.bookingID));
        card.appendChild(createBookingField("Passenger", b.name || ""));
        card.appendChild(createBookingField("Destination", b.place || ""));
        card.appendChild(createBookingField("Guests", String(b.guests ?? 1)));

        if (Array.isArray(b.extraPassengers) && b.extraPassengers.length > 0) {
            card.appendChild(
                createBookingField("Other Passengers", b.extraPassengers.join(", "))
            );
        }

        card.appendChild(createBookingField("Arrival", b.arrival || ""));
        card.appendChild(createBookingField("Leaving", b.leaving || ""));

        const fareValue = typeof b.fare === "number"
            ? "₹" + b.fare.toLocaleString("en-IN")
            : String(b.fare || "");
        card.appendChild(createBookingField("Total Fare", fareValue));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-booking-btn";
        deleteBtn.textContent = "Delete Booking";
        deleteBtn.addEventListener("click", () => deleteBooking(index));
        card.appendChild(deleteBtn);

        list.appendChild(card);
    });
}

function deleteBooking(index) {
    const user = (localStorage.getItem("loggedInUser") || "").trim().toLowerCase();
    if (!user) return;

    const allBookings = safeGetJSON("bookings", {});
    if (!Array.isArray(allBookings[user]) || index < 0 || index >= allBookings[user].length) {
        return;
    }

    allBookings[user].splice(index, 1);
    localStorage.setItem("bookings", JSON.stringify(allBookings));
    loadBookings();
}

document.addEventListener("DOMContentLoaded", () => {
    normalizeStoredBookings();
    initHeaderNavigation();
    initVideoSlider();
    initSwipers();
    initPackageSearch();
    initAuthForms();
    initBookingFlow();
    initContactForm();
    loadBookings();
});