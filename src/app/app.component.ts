import { Component, AfterViewInit, Inject, PLATFORM_ID } from "@angular/core";
import { Router, NavigationEnd, RouterOutlet } from "@angular/router";
import { filter } from "rxjs/operators";
import { isPlatformBrowser } from "@angular/common";
import { LenisService } from "../core/lenis.service";
import { ScrollAnimService } from "../core/scroll-anim.service";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`
})
export class AppComponent implements AfterViewInit {
  private isBrowser: boolean;

  constructor(
    private router: Router,
    private lenis: LenisService,
    private anim: ScrollAnimService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    document.body.classList.add("anim-on"); // if you used the reveal fallback trick
    this.lenis.init();

    // ✅ Run animations AFTER navigation completes (DOM is present)
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        // allow DOM paint
        requestAnimationFrame(() => {
          this.anim.init();
          this.anim.refresh();
        });
      });
  }
}
