import { Injectable, NgZone } from "@angular/core";
import Lenis from "@studio-freight/lenis";

@Injectable({ providedIn: "root" })
export class LenisService {
  private lenis?: Lenis;

  constructor(private zone: NgZone) {}

  init() {
    if (this.lenis) return;

    this.lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    //   smoothTouch: false,
      touchMultiplier: 1.5,
      lerp: 0.10
    });

    this.zone.runOutsideAngular(() => {
      const raf = (time: number) => {
        this.lenis?.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    });
  }

  scrollTo(target: string | number, offset = -70) {
    this.lenis?.scrollTo(target as any, { offset });
  }
}
