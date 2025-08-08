document.addEventListener("DOMContentLoaded", function () {
    document.body.style.height = "500vh";

    const slides = document.querySelectorAll(".slide");
    const totalSlides = slides.length;

    slides.forEach((slide, i) => {
        if (i === 0) {
            gsap.set(slide, {
                scale: 1,
                zIndex: 0,
            });
        } else {
            gsap.set(slide, {
                scale: 0,
                zIndex: 5 - i,
            });
        }
    });

    const scrollHeight = document.body.scrollHeight - window.innerHeight;
    const sectionHeight = scrollHeight / (totalSlides - 1);

    for (let i = 0; i < totalSlides; i++) {
        const startPosition = (i - 1) * sectionHeight;
        const endPosition = i * sectionHeight;

        gsap.timeline({
            scrollTrigger: {
                trigger: "body",
                start: startPosition + "px top",
                end: endPosition + "px top",
                scrub: 1,
                onEnter: () => {
                    gsap.set(slides[i], { zIndex: 10 });
                },
            },
        }).fromTo(
            slides[i],
            {
                scale: 0,
            },
            {
                scale: 1,
                ease: "power2.inOut",
            },
            0
        );

        if (slides[i].querySelector(".slide-img")) {
            gsap.fromTo(
                slides[i].querySelector(".slide-img"),
                {
                    scale: 1.5,
                },
                {
                    scale: 1,
                    scrollTrigger: {
                        trigger: "body",
                        start: startPosition + "px top",
                        end: endPosition + "px top",
                        scrub: 1,
                    },
                    ease: "power2.inOut",
                }
            );
        }
    }
});
