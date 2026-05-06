window.addEventListener("load", function () {

    const c1 = document.querySelector(".chincheta1");
    const c2 = document.querySelector(".chincheta2");
    const c3 = document.querySelector(".chincheta3");

    const phones = document.querySelectorAll(".phone");

    const p1 = phones[0];
    const p3 = phones[2];

    c1.classList.add("chincheta1");

    c1.addEventListener("animationend", function () {

        p1.classList.add("article1");

        p1.addEventListener("animationend", function () {

            c2.classList.add("chincheta2");

            c2.addEventListener("animationend", function () {

                c3.classList.add("chincheta3");

                c3.addEventListener("animationend", function () {

                    p3.classList.add("article3");

                });

            });

        });

    });

});