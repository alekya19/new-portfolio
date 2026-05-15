import { Directive, ElementRef, AfterViewInit, Inject, PLATFORM_ID, Input } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

@Directive({
  selector: "[reveal]",
  standalone: true
})
export class RevealDirective implements AfterViewInit {
  @Input() revealDelay = 0;     // seconds
  @Input() revealY = 18;        // px
  @Input() revealDuration = 0.9;
@Input() revealStaggerIndex = 0;

  private static pluginReady = false;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    if (!RevealDirective.pluginReady) {
      gsap.registerPlugin(ScrollTrigger);
      RevealDirective.pluginReady = true;
    }

    const node = this.el.nativeElement;

    gsap.set(node, { opacity: 0, y: this.revealY, filter: "blur(10px)" });

   gsap.fromTo(
  node,
  {
    opacity: 0,
    y: this.revealY,
    filter: "blur(10px)"
  },
  {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: this.revealDuration,
    delay: this.revealDelay + this.revealStaggerIndex * 0.08,
    ease: "power3.out",
    clearProps: "filter",
    scrollTrigger: {
      trigger: node,
      start: "top 85%",
      end: "bottom 15%",

      // ✅ THIS is the magic
      toggleActions: "play reverse play reverse",

      // optional but nice
      fastScrollEnd: true,
      preventOverlaps: true
    }
  }
);

  }
  
}
