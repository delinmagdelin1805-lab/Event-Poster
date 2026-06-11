/* Event Poster Button */

const button =
    document.querySelector("button");

/* Click Animation */

button.addEventListener("click", () => {

    button.innerText =
        "Tickets Booked";

    setTimeout(() => {

        button.innerText =
            "Book Tickets";

    }, 2000);

});