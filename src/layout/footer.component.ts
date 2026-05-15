import { Component } from "@angular/core";
import { PORTFOLIO } from "../data/portfolio.data";

@Component({
  selector: "app-footer",
  standalone: true,
  template: `
    <footer class="foot">
      <div class="container row">
        <div class="muted">© {{year}} {{data.name}} • Built with Angular</div>
        <div class="muted small">
          Smooth scroll (Lenis) • Animations (GSAP) • Hero particles (Three.js)
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .foot{ padding: 26px 0 40px; border-top: 1px solid rgba(255,255,255,.08); }
    .row{ display:flex; justify-content:space-between; gap: 14px; flex-wrap: wrap; }
    .muted{ color: var(--muted); }
    .small{ font-size: 12.5px; }
  `]
})
export class FooterComponent {
  data = PORTFOLIO;
  year = new Date().getFullYear();
}
