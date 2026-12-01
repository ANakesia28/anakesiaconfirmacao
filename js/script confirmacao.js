
const WHATSAPP = "5527988994135";

const form = document.getElementById("confirmation-form");
const attendanceOptions = document.querySelectorAll(
    'input[name="attendance"]'
);

const companionsGroup = document.getElementById("companions-group");
const companionsSelect = document.getElementById("companions");

// ESCONDER A QUANTIDADE DE ACOMPANHANTES
// QUANDO A PESSOA NÃO PUDER COMPARECER

attendanceOptions.forEach(option => {

    option.addEventListener("change", () => {

        if (option.checked && option.value.startsWith("Não")) {

            companionsGroup.style.display = "none";
            companionsSelect.value = "0";

        } else if (option.checked) {

            companionsGroup.style.display = "block";

        }

    });

});

// ENVIAR CONFIRMAÇÃO PELO WHATSAPP

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const guestName = document
        .getElementById("guest-name")
        .value.trim();

    const attendance = document.querySelector(
        'input[name="attendance"]:checked'
    );

    const companions = companionsSelect.value;

    if (!guestName || !attendance) {
        alert("Preencha seu nome e selecione uma opção.");
        return;
    }

    let message = `Olá, Ana Késia e Maykon! 🤎

Estou respondendo ao convite do Chá de Casa Nova.

Nome: ${guestName}

Confirmação: ${attendance.value}`;

    if (attendance.value.startsWith("Sim")) {

        message += `

Acompanhantes: ${companions}`;

    }

    message += `

Data: 10 de abril de 2027
Horário: 15h

Com carinho! ♡`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});
