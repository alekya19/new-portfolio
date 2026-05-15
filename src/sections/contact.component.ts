import { Component } from "@angular/core";
import { PORTFOLIO } from "../data/portfolio.data";

@Component({
  selector: "app-contact",
  standalone: true,
  template: `
    <div class="grid grid-2">
      <div>
        <div class="kicker reveal" reveal>Contact</div>
        <h2 class="h2 reveal" reveal>Let’s build something clean & fast</h2>
        <p class="p reveal" reveal>
          If you want to discuss an Angular role, freelance UI build, or analytics-driven dashboards,
          I’m happy to chat.
        </p>

        <div class="cta reveal" reveal>
          <a magnetic class="btn primary" [href]="data.links.email">Email me</a>
          <a magnetic class="btn" [href]="data.links.linkedin" target="_blank" rel="noreferrer">LinkedIn</a>
          <a magnetic class="btn" [href]="data.links.github" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>

      <div class="card pad reveal proj hover-glow" reveal>
        <h3 class="t">Quick message</h3>
        <p class="p">This opens your mail app with a pre-filled subject.</p>
        <div class="divider"></div>
        <a class="btn primary" [href]="mailto()">Compose Email</a>
      </div>
    </div>
  `,
  styles: [`
    .pad{ padding: 18px; }
    .t{ margin: 0 0 10px; font-size: 16px; }
    .cta{ display:flex; gap: 12px; flex-wrap: wrap; margin-top: 16px; }
  `]
})
export class ContactComponent {
  data = PORTFOLIO;
  mailto(){
    const subject = encodeURIComponent("Portfolio Inquiry");
    const body = encodeURIComponent("Hi Sai,\n\nI saw your portfolio and would love to connect.\n\nThanks!");
    return `${this.data.links.email}?subject=${subject}&body=${body}`;
  }
}
