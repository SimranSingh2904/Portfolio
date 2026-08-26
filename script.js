// ================= NAVIGATION =================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ================= ACTIVE SECTION =================

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 140;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);

window.addEventListener(
    "load",
    updateActiveNavigation
);



// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(
    ".section, .skill-card, .project-card, .certificate-card, .achievement-card, .education-card, .training-card, .contact-card"
);


const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});



// ================= CURRENT YEAR =================

const copyright =
    document.querySelector(".copyright");


if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()} Simran Singh. All Rights Reserved.`;

}



// ================= RESUME DOWNLOAD =================

const resumeButton =
    document.querySelector(
        '#resume a[download]'
    );


if (resumeButton) {

    resumeButton.addEventListener(
        "click",
        () => {

            console.log(
                "Resume download started."
            );

        }
    );

}



// ================= GITHUB LINKS =================

const githubLinks =
    document.querySelectorAll(
        'a[href*="github.com"]'
    );


githubLinks.forEach((link) => {

    link.addEventListener(
        "click",
        () => {

            console.log(
                "Opening GitHub repository/profile."
            );

        }
    );

});



// ================= EMAIL LINKS =================

const emailLinks =
    document.querySelectorAll(
        'a[href^="mailto:"]'
    );


emailLinks.forEach((link) => {

    link.addEventListener(
        "click",
        () => {

            console.log(
                "Opening email client."
            );

        }
    );

});



// ================= BACK TO TOP =================

const backToTop =
    document.createElement("button");


backToTop.innerHTML = "↑";

backToTop.setAttribute(
    "aria-label",
    "Back to top"
);

backToTop.className =
    "back-to-top";

backToTop.type =
    "button";


document.body.appendChild(
    backToTop
);


// Show button after scrolling

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 500) {

            backToTop.classList.add(
                "visible"
            );

        } else {

            backToTop.classList.remove(
                "visible"
            );

        }

    }
);


// Scroll to top

backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);



// ================= PAGE LOADED =================

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

    }
);