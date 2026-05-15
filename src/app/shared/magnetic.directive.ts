import { Directive, ElementRef, HostListener, Input } from "@angular/core";

@Directive({
  selector: "[magnetic]",
  standalone: true
})
export class MagneticDirective {
  @Input() magneticStrength = 18;

  constructor(private el: ElementRef<HTMLElement>) {
    this.el.nativeElement.style.willChange = "transform";
    this.el.nativeElement.style.transition = "transform 120ms ease";
  }

  @HostListener("mousemove", ["$event"])
  onMove(e: MouseEvent) {
    const r = this.el.nativeElement.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    this.el.nativeElement.style.transform =
      `translate(${x * this.magneticStrength}px, ${y * this.magneticStrength}px)`;
  }

  @HostListener("mouseleave")
  onLeave() {
    this.el.nativeElement.style.transform = "translate(0,0)";
  }
}
