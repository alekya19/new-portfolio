import { Injectable, NgZone } from "@angular/core";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

@Injectable({ providedIn: "root" })
export class ScrollAnimService {
  private pluginRegistered = false;

  constructor(private zone: NgZone) {}

  init() {
    if (!this.pluginRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      this.pluginRegistered = true;
    }

    this.zone.runOutsideAngular(() => {
      // ✅ Clear previous triggers/animations to avoid duplicates
      ScrollTrigger.getAll().forEach(t => t.kill());
      gsap.killTweensOf(".reveal");

      // ✅ Build reveal animations
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
  gsap.fromTo(
    el,
    { opacity: 0, y: 18, filter: "blur(10px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true }
    }
  );
});


      // Optional parallax
      gsap.utils.toArray<HTMLElement>(".parallax").forEach((el) => {
        // gsap.to(el, {
        //   y: -24,
        //   ease: "none",
        //   scrollTrigger: {
        //     trigger: el,
        //     start: "top bottom",
        //     end: "bottom top",
        //     scrub: true
        //   }
        // });
        gsap.to(el, {
    y: -40,
    ease: "none",
    scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true }
  });
      });
    });
  }

  refresh() {
    // ✅ refresh after layout changes
    ScrollTrigger.refresh(true);
  }
}
