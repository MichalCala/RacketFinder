
// Baza rakiet tenisowych

const rackets = [
    {
        id: "wilson-clash",
        name: "Wilson Clash 100",
        category: "Komfort",
        price: 850,
        weight: 295,
        headSize: 100,
        stringPattern: "16x19",
        image: "images/wilson-clash.jpg",
        levels: ["beginner", "intermediate"],
        styles: ["all-round", "defensive"],
        priorities: ["comfort", "balance"],
        description: "Elastyczna i komfortowa rakieta zapewniająca dużą wszechstronność."
    },
    {
        id: "babolat-pure-aero",
        name: "Babolat Pure Aero",
        category: "Rotacja",
        price: 950,
        weight: 300,
        headSize: 100,
        stringPattern: "16x19",
        image: "images/babolat-pure-aero.jpg",
        levels: ["intermediate", "advanced"],
        styles: ["offensive", "defensive"],
        priorities: ["spin", "power"],
        description: "Rakieta dla graczy preferujących dynamiczne uderzenia z dużą rotacją."
    },
    {
        id: "head-speed",
        name: "Head Speed MP",
        category: "Wszechstronność",
        price: 850,
        weight: 300,
        headSize: 100,
        stringPattern: "16x19",
        image: "images/head-speed.jpg",
        levels: ["intermediate", "advanced"],
        styles: ["all-round", "offensive"],
        priorities: ["balance", "control"],
        description: "Uniwersalna rakieta łącząca kontrolę, moc i manewrowość."
    },
    {
        id: "yonex-ezone",
        name: "Yonex Ezone 100",
        category: "Moc",
        price: 900,
        weight: 300,
        headSize: 100,
        stringPattern: "16x19",
        image: "images/yonex-ezone.jpg",
        levels: ["intermediate", "advanced"],
        styles: ["offensive", "all-round"],
        priorities: ["power", "comfort"],
        description: "Rakieta oferująca łatwe generowanie mocy oraz wysoki komfort gry."
    },
    {
        id: "wilson-blade",
        name: "Wilson Blade 98",
        category: "Kontrola",
        price: 950,
        weight: 305,
        headSize: 98,
        stringPattern: "16x19",
        image: "images/wilson-blade.jpg",
        levels: ["advanced"],
        styles: ["offensive", "all-round"],
        priorities: ["control"],
        description: "Precyzyjna rakieta dla zaawansowanych zawodników ceniących kontrolę."
    },
    {
        id: "head-ti-s6",
        name: "Head Ti. S6",
        category: "Moc i komfort",
        price: 450,
        weight: 225,
        headSize: 115,
        stringPattern: "16x19",
        image: "images/head-ti-s6.jpg",
        levels: ["beginner"],
        styles: ["defensive", "all-round"],
        priorities: ["power", "comfort"],
        description: "Lekka rakieta z dużą główką, ułatwiająca naukę gry."
    },
    {
        id: "babolat-pure-drive",
        name: "Babolat Pure Drive",
        category: "Moc",
        price: 950,
        weight: 300,
        headSize: 100,
        stringPattern: "16x19",
        image: "images/babolat-pure-drive.jpg",
        levels: ["intermediate", "advanced"],
        styles: ["offensive", "all-round"],
        priorities: ["power", "spin"],
        description: "Dynamiczna rakieta zapewniająca dużą moc uderzeń."
    },
    {
        id: "head-gravity",
        name: "Head Gravity MP",
        category: "Kontrola",
        price: 800,
        weight: 295,
        headSize: 100,
        stringPattern: "16x20",
        image: "images/head-gravity.jpg",
        levels: ["intermediate", "advanced"],
        styles: ["defensive", "all-round"],
        priorities: ["control", "comfort"],
        description: "Rakieta zapewniająca dobre czucie piłki i kontrolę uderzeń."
    },
    {
        id: "yonex-vcore",
        name: "Yonex Vcore 100",
        category: "Rotacja",
        price: 1000,
        weight: 300,
        headSize: 100,
        stringPattern: "16x19",
        image: "images/yonex-vcore.jpg",
        levels: ["intermediate", "advanced"],
        styles: ["offensive", "defensive"],
        priorities: ["spin", "power"],
        description: "Rakieta przeznaczona do gry z dużą rotacją topspinową."
    },
    {
        id: "wilson-pro-staff",
        name: "Wilson Pro Staff 97",
        category: "Precyzja",
        price: 1100,
        weight: 315,
        headSize: 97,
        stringPattern: "16x19",
        image: "images/wilson-pro-staff.jpg",
        levels: ["advanced"],
        styles: ["offensive", "all-round"],
        priorities: ["control"],
        description: "Wymagająca rakieta oferująca wysoką precyzję i stabilność."
    },
    {
        id: "head-boom",
        name: "Head Boom MP",
        category: "Moc i komfort",
        price: 750,
        weight: 295,
        headSize: 100,
        stringPattern: "16x19",
        image: "images/head-boom.jpg",
        levels: ["intermediate"],
        styles: ["offensive", "all-round"],
        priorities: ["power", "comfort", "balance"],
        description: "Wszechstronna rakieta ułatwiająca generowanie mocy."
    },
    {
        id: "wilson-ultra-team",
        name: "Wilson Ultra Team",
        category: "Łatwość gry",
        price: 450,
        weight: 280,
        headSize: 100,
        stringPattern: "16x19",
        image: "images/wilson-ultra-team.jpg",
        levels: ["beginner", "intermediate"],
        styles: ["all-round", "offensive"],
        priorities: ["power", "balance"],
        description: "Lekka i łatwa w prowadzeniu rakieta dla rozwijających się graczy."
    }
];


// Algorytm doboru rakiet

function findRackets(level, style, priority, budget) {

    const matchedRackets = [];

    for (const racket of rackets) {

        // Sprawdzenie budżetu
        if (budget !== "unlimited" && racket.price > Number(budget)) {
            continue;
        }

        let score = 0;

        // Dopasowanie poziomu zaawansowania
        if (racket.levels.includes(level)) {
            score += 40;
        }

        // Dopasowanie stylu gry
        if (racket.styles.includes(style)) {
            score += 30;
        }

        // Dopasowanie preferowanych właściwości
        if (racket.priorities.includes(priority)) {
            score += 30;
        }

        // Dodanie rakiety do wyników
        if (score > 0) {
            matchedRackets.push({
                ...racket,
                score: score
            });
        }
    }

    // Sortowanie malejąco według punktacji
    matchedRackets.sort((a, b) => b.score - a.score);

    // Zwrócenie maksymalnie trzech najlepszych rakiet
    return matchedRackets.slice(0, 3);
}


// Wyświetlanie wyników wyszukiwania

function displayResults(results) {

    const resultsSection = document.getElementById("results");
    const resultsContainer = document.getElementById("results-container");

    // Usunięcie poprzednich wyników
    resultsContainer.innerHTML = "";

    // Pokazanie sekcji wyników
    resultsSection.hidden = false;

    // Obsługa braku pasujących rakiet
    if (results.length === 0) {

        resultsContainer.innerHTML = `
            <p class="no-results">
                Nie znaleziono pasujących rakiet.
                Spróbuj zmienić kryteria wyszukiwania.
            </p>
        `;

    } else {

        // Generowanie kart rakiet
        for (const racket of results) {

            const card = `
                <article class="racket-card">

                    <img src="${racket.image}"
                         alt="Rakieta tenisowa ${racket.name}">

                    <div class="racket-info">

                        <h3>${racket.name}</h3>

                        <p class="racket-category">
                            ${racket.category}
                        </p>

                        <div class="match-score">

                            <p>
                                Dopasowanie: ${racket.score}/100 pkt
                            </p>

                            <progress value="${racket.score}"
                                      max="100"
                                      aria-label="Punkty dopasowania">
                            </progress>

                        </div>

                        <p>${racket.description}</p>

                        <ul class="racket-specs">
                            <li>Waga: ${racket.weight} g</li>
                            <li>Główka: ${racket.headSize} cali²</li>
                            <li>Układ strun: ${racket.stringPattern}</li>
                        </ul>

                        <p class="racket-price">
                            ${racket.price} zł
                        </p>

                        <button type="button"
                                class="details-button"
                                data-racket="${racket.id}">
                            Zobacz szczegóły
                        </button>

                    </div>

                </article>
            `;

            resultsContainer.insertAdjacentHTML("beforeend", card);
        }
    }

    // Przewinięcie strony do wyników
    resultsSection.scrollIntoView();
}


// Pobieranie elementów formularza

const racketForm = document.getElementById("racket-form");


// Obsługa formularza doboru rakiet

racketForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const level = document.getElementById("level").value;
    const style = document.getElementById("play-style").value;
    const priority = document.getElementById("priority").value;
    const budget = document.getElementById("budget").value;

    const results = findRackets(level, style, priority, budget);

    displayResults(results);

});


// Wyświetlanie szczegółów rakiety

function showRacketDetails(racketId) {

    const racket = rackets.find(function(racket) {
        return racket.id === racketId;
    });

    if (!racket) {
        return;
    }

    document.getElementById("modalRacketName").textContent =
        racket.name;

    const modalImage = document.getElementById("modalRacketImage");

    modalImage.src = racket.image;
    modalImage.alt = "Rakieta tenisowa " + racket.name;

    document.getElementById("modalRacketInfo").innerHTML = `

        <p class="racket-category">
            ${racket.category}
        </p>

        <p>${racket.description}</p>

        <h3>Parametry techniczne</h3>

        <ul class="racket-specs">
            <li>Waga: ${racket.weight} g</li>
            <li>Rozmiar główki: ${racket.headSize} cali²</li>
            <li>Układ strun: ${racket.stringPattern}</li>
        </ul>

        <p class="racket-price">${racket.price} zł</p>

    `;

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("racketModal")
    );

    modal.show();
}


// Obsługa kliknięcia przycisku szczegółów

document.addEventListener("click", function(event) {

    const button = event.target.closest(".details-button");

    if (button) {

        const racketId = button.dataset.racket;

        showRacketDetails(racketId);
    }

});


// Obsługa formularza kontaktowego

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("contact-email").value;
    const message = document.getElementById("contact-message").value;

    // Sprawdzenie poprawności danych
    if (email.trim() === "" || message.trim() === "") {

        contactStatus.textContent =
            "Uzupełnij wszystkie pola formularza.";

        contactStatus.className = "contact-error";

        return;
    }

    // Wyświetlenie komunikatu potwierdzającego
    contactStatus.textContent =
        "Dziękujemy za wiadomość! Formularz został poprawnie uzupełniony. Jest to wersja demonstracyjna.";

    contactStatus.className = "contact-success";

    // Wyczyszczenie formularza
    contactForm.reset();

});


