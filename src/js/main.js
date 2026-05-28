import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom 60%",
    scrub: true,
    pin: true,
    pinSpacing: true,
  },
});

timeline
  .to(".hero h1", {
    top: 12,
    left: 12,
    xPercent: 0,
    yPercent: 0,
    scale: 0.7,
    ease: "none",
  })
  .to(
    "header h3",
    {
      opacity: 1,
      duration: 0.05,
      ease: "none",
    },
    0.6,
  )
  .to(
    ".hero h1",
    {
      opacity: 0,
      duration: 0.05,
      ease: "none",
    },
    0.65,
  );
