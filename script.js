
// ANIMAÇÕES COM A ROLAGEM

gsap.registerPlugin(ScrollTrigger,ScrollSmoother,SplitText);

ScrollSmoother.create({
    smooth:1.5,
    effects: true
})

function animarPagina() {
  // ANIMAÇÕES DO HERO

  gsap.from(".hero", {
    opacity: 0,
    duration: 2,
  });

  gsap.from("picture:nth-child(2)", {
    y: 60,
    duration: 1,
  });

  gsap.from("picture:nth-child(1)", {
    y: -60,
    duration: 1,
  });

  // ANIMAÇÕES DOS CARDS
  gsap.from(".card", {
    opacity: 0,
    duration: 1,
    y: 30,
    filter: "blur(10px)",
    stagger: 0.5,
    scrollTrigger: {
      trigger: ".cards", //Referencia de quando a animação vai começar
      markers: false,
      start: "0% 80%",
      end: "100% 70%",
      scrub: 3,
    },
  });

  // ANIMAÇÕES DAS CIDADES
  gsap.from(".secaoAgradecimentos ul li", {
    opacity: 0,
    x: 20,
    filter: "blur(10px)",
    stagger: 0.5,
    scrollTrigger: {
      trigger: ".secaoAgradecimentos ul",
      start: "0% 80%",
      end: "100% 50%",
      scrub: 2,
    },
  });

  //ANIMAÇÕES DO FOOTER
  gsap.from("footer", {
    y: "-20%",
    immediateRender: false,
    scrollTrigger: {
      trigger: "footer",
      scrub: 2,
      invalidateOnrefresh: true,
      end: "100% 100%",
    },
  });

  //ANIMAÇÕES DAS LETRAS

  const textSplitGroup = document.querySelectorAll(".textSplit");

  textSplitGroup.forEach((textSplit) => {
    const Split = SplitText.create(textSplit, {
      type: "lines, words, chars",
      mask: "lines",
    });

    gsap.from(Split.chars, {
      y: 40,
      duration: 0.3,
      stagger: 0.03,
      scrollTrigger: {
        trigger: textSplit,
      },
    });
  });
}

// PRE-LOADER

const tl = gsap.timeline({
  onComplete() {
    gsap.to("#preLoader", {
        opacity: 0,
        display:"none",
        animarPagina
    });
  },
});

tl.to("#preLoader path", {
  duration: 3,
  strokeDashoffset: 0
});

tl.to("#preLoader path", {
  fill: "rgb(171, 6, 6)",
  strokeDashoffset: 0,
});




