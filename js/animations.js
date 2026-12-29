(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.Typed) {
    $("#typed").textContent = "";
    new Typed("#typed", {
      strings: [
        "développeur web",
        "développeur d'applications",
        "titulaire du BTS IDA",
      ],
      typeSpeed: 60,
      backSpeed: 30,
      loop: true,
    });
  }

  const canvas = $("#particles"),
    ctx = canvas.getContext("2d");
  let dots = [];
  const resize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    dots = Array.from({ length: innerWidth < 768 ? 30 : 80 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      s: Math.random() * 0.4 + 0.1,
    }));
  };
  addEventListener("resize", resize);
  resize();
  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#22D3EE88";
    dots.forEach((d) => {
      d.y = (d.y - d.s + canvas.height) % canvas.height;
      ctx.fillRect(d.x, d.y, 2, 2);
    });
    requestAnimationFrame(draw);
  })();

  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    addEventListener(
      "pointermove",
      (e) =>
        ($("#cursor").style.transform =
          `translate(${e.clientX}px,${e.clientY}px)`),
    );
    $$(".magnetic").forEach((b) => {
      b.onpointermove = (e) => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.x - r.width / 2) * 0.25}px ${(e.clientY - r.y - r.height / 2) * 0.35}px`;
      };
      b.onpointerleave = () => (b.style.translate = "");
    });
    // Délégation : fonctionne aussi après un filtrage
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest(".tilt");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.transform = `perspective(700px) rotateY(${((e.clientX - r.x) / r.width - 0.5) * 10}deg) rotateX(${(0.5 - (e.clientY - r.y) / r.height) * 10}deg)`;
    });
    document.addEventListener("pointerout", (e) => {
      const c = e.target.closest(".tilt");
      if (c && !c.contains(e.relatedTarget)) c.style.transform = "";
    });
  }

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  $("#name").innerHTML = [...$("#name").textContent]
    .map((l) => `<span class="letter">${l}</span>`)
    .join("");
  gsap.from(".letter", { opacity: 0, y: 40, stagger: 0.05, delay: 1.4 });
  const reveal = (el, vars) =>
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 0.7,
      scrollTrigger: { trigger: el, start: "top 88%" },
      ...vars,
    });
  $$("h2").forEach((h) => reveal(h, { clipPath: "inset(0 100% 0 0)", y: 0 }));
  $$(".reveal").forEach((el) => reveal(el));
  gsap.from("#skills .card", {
    opacity: 0,
    y: 50,
    stagger: 0.12,
    scrollTrigger: { trigger: "#skills", start: "top 85%" },
    clearProps: "all",
  });
  gsap.from("#line", {
    scaleY: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".timeline",
      start: "top 70%",
      end: "bottom 70%",
      scrub: true,
    },
  });
  gsap.to(".orb", {
    yPercent: 80,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
})();
