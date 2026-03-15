document.addEventListener("DOMContentLoaded", function () {
    const matchs = [
        { id: 1, equipe1: "FC KOORAWAVE", equipe2: "Raja Club", date: "15/03/2025", heure: "20:00", stade: "Stade Mohammed V", prix: { tribune: 200, virage: 100, pelouse: 50 } },
        { id: 2, equipe1: "FC KOORAWAVE", equipe2: "Wydad AC", date: "22/03/2025", heure: "18:00", stade: "Stade Mohammed V", prix: { tribune: 250, virage: 120, pelouse: 60 } },
        { id: 3, equipe1: "FC KOORAWAVE", equipe2: "AS FAR", date: "05/04/2025", heure: "21:00", stade: "Stade Mohammed V", prix: { tribune: 300, virage: 150, pelouse: 80 } }
    ];

    // const reservations = [
    //     { matchId: 1, categorie: "tribune", nbTickets: 2 },
    //     { matchId: 2, categorie: "virage", nbTickets: 3 }
    // ];

    const match = {
        id: 1,
        equipe1: "FC KOORAWAVE",
        equipe2: "Raja Club",
        date: "15/03/2025",
        heure: "20:00",
        stade: "Stade Mohammed V"
    };


    const prochainMatch = document.getElementById("Prochain_match");
    const alertBox = document.getElementById("form_alert");
    const form = document.getElementById("form");

    matchs.forEach((m) => {
        prochainMatch.innerHTML +=
            `
            <div class="bg-white rounded shadow p-4 mb-4">
                <h2 class="text-lg font-bold mb-2">${m.equipe1} vs ${m.equipe2}</h2>
                <p class="text-gray-700 mb-1">${m.date}</p>
                <p class="text-gray-700 mb-1">${m.heure}</p>
                <p class="text-gray-700 mb-1">${m.stade}</p>
                <button class=" reserver bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700" data-id="${m.id}">Réserver</button>
            </div>
        `
    });

    const reserver = document.querySelectorAll(".reserver");
    let total = 0;

    reserver.forEach((button) => {
        button.addEventListener('click', () => {
            total++;
            const form = document.getElementById("form");
            form.scrollIntoView({ behavior: "smooth" });
            const matchId = button.dataset.id;
            const selectElement = document.getElementById("Match");
            const totalReserv = document.getElementById("totalReserv");
            totalReserv.innerText = total;
            selectElement.value = matchId;
        });
    });


    function getMatchById(matchId) {
        return matchs.find(m => m.id === Number(matchId));
    }

    // console.log(getMatchById(1));

    function getMatchesSortedByPrice(categories) {
        let copyMatch = [...matchs];

        copyMatch.sort((m1, m2) => {
            let price1 = m1.prix[categories];
            let price2 = m2.prix[categories];
            return price1 - price2;
        })

        return copyMatch;
    }

    // console.log(getMatchesSortedByPrice("virage"));

    function getTotalRevenue(reservations) {
        let total = 0;

        reservations.forEach(r => {
            const match = getMatchById(r.matchId);
            const price = match.prix[r.categorie];
            total += price * r.nbTickets;
        });

        return total;
    }

    // console.log(getTotalRevenue(reservations));

    function formatMatchInfo(match) {
        return `${match.equipe1} vs ${match.equipe2} —  ${match.date} at ${match.heure} —  ${match.stade}`;
    }

    // console.log(formatMatchInfo(match));

    function showAlert(message, type = "error") {
        if (!alertBox) return;

        if (Array.isArray(message)) {
            alertBox.innerHTML = message.join(".<br>");
        } else {
            alertBox.textContent = message;
        }

        if (type === 'error') {
            alertBox.className = "fixed top-6 left-1/2 -translate-x-1/2 px-6 py-4 rounded-2xl shadow-xl text-sm font-bold z-50 bg-red-100 text-red-700 border border-red-200";
        } else if (type === 'success') {
            alertBox.className = "fixed top-6 left-1/2 -translate-x-1/2 px-6 py-4 rounded-2xl shadow-xl text-sm font-bold z-50 bg-green-100 text-green-700 border border-green-200";
        }

        alertBox.classList.remove("hidden");

        setTimeout(() => {
            alertBox.classList.add("hidden");
        }, 5000);
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let errors = [];

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const telephone = document.getElementById("telephone").value;
        const match = document.getElementById("Match").value;
        const place = document.querySelector('input[name="place"]:checked');
        const nomberTickets = document.getElementById("nomber_tickets").value;
        const commentaire = document.getElementById("commentaire").value;
        const check = document.getElementById("check");
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const phoneRegex = /^[0-9]{10}$/;

        if (name.length < 3) {
            errors.push("Name must contain at least 3 characters");
        }

        if (!emailRegex.test(email)) {
            errors.push("Email is not valid");
        }

        if (!phoneRegex.test(telephone)) {
            errors.push("Telephone must contain exactly 10 digits");
        }

        if (!match) {
            errors.push("Please select a match");
        }

        if (!place) {
            errors.push("Please select a place");
        }

        if (nomberTickets < 1 || nomberTickets > 10) {
            errors.push("Number of tickets must be between 1 and 10");
        }

        if (!commentaire) {
            errors.push("Please write a comment");
        }

        if (!check.checked) {
            errors.push("You must accept the terms and conditions");
        }

        if (errors.length > 0) {
            showAlert(errors, "error");
            return;
        }

        showAlert("Votre réservation a été effectuée avec succès!", "success");
        form.reset();
    });


    let reservations = [];

    function renderReservations() {
        const tableSection = document.getElementById("Mes_Reservations");

        if (!tableSection) return;

        if (reservations.length === 0) {
            tableSection.innerHTML = "<p class='text-gray-600'>Aucune réservation pour le moment.</p>";
            return;
        }

        let table =
            `
            <table class="w-full border-collapse text-sm">
            <thead>
                <tr class="bg-gray-200">
                    <th class="border px-2 py-1">Match</th>
                    <th class="border px-2 py-1">Catégorie</th>
                    <th class="border px-2 py-1">Nb Tickets</th>
                    <th class="border px-2 py-1">Prix Total</th>
                    <th class="border px-2 py-1">Date</th>
                    <th class="border px-2 py-1">Action</th>
                </tr>
            </thead>
            <tbody>
        `;

        reservations.forEach((r, index) => {
            table += `
            <tr>
                <td class="border px-2 py-1">${r.matchLabel}</td>
                <td class="border px-2 py-1">${r.categorie}</td>
                <td class="border px-2 py-1">${r.nbTickets}</td>
                <td class="border px-2 py-1">${r.prixTotal} MAD</td>
                <td class="border px-2 py-1">${r.dateReservation}</td>
                <td class="border px-2 py-1">
                    <button class="delete-btn bg-red-500 text-white px-2 py-1 rounded" data-index="${index}">Supprimer</button>
                </td>
            </tr>
            `
        });

        table += `</tbody></table>`;

        const totalCount = document.getElementById("totalReserv");
        const totalPrice = reservations.reduce((sum, r) => sum + r.prixTotal, 0);

        if (totalCount)
            totalCount.innerHTML = reservations.length;

        tableSection.innerHTML = table;

        const deleteButtons = tableSection.querySelectorAll(".delete-btn");

        deleteButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = btn.dataset.index;
                reservations.splice(idx, 1);
                renderReservations();
            });
        });
    }

    function addReservation(formData) {
        const reservation = {
            id: Date.now(),
            nomComplet: "...",
            email: "...",
            telephone: "...",
            matchId: 1,
            matchLabel: "FC KOORAWAVE vs Raja Club — 15/03/2025",
            categorie: "tribune",
            nbTickets: 2,
            prixUnitaire: 200,
            prixTotal: 400,
            dateReservation: new Date().toLocaleDateString("fr-FR")
        };
    }

    reservations.push(reservations);
    renderReservations();
});