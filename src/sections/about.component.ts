import { Component } from "@angular/core";
import { PORTFOLIO } from "../data/portfolio.data";
import { RevealDirective } from "../app/shared/reveal.directive";

@Component({
  selector: "app-about",
  standalone: true,
  imports: [RevealDirective],
  template: `
    <div class="grid grid-2">
     <div>
  <div reveal class="kicker reveal">About</div>

  <h2 reveal [revealDelay]="0.05" class="h2 reveal">
    Engineering clean UI + real business value
  </h2>

  <p reveal [revealDelay]="0.12" class="p reveal">
    I specialize in Angular front-end engineering, building scalable, high-performance
    applications used in enterprise environments.
    I focus on clean architecture, reusable components, and seamless API-driven workflows
    that turn complex business requirements into intuitive user experiences.
  </p>

  <div class="divider"></div>

  <p class="p reveal">
    This portfolio reflects how I like to build: polished interfaces, smooth interactions,
    thoughtful animations, and attention to detail without unnecessary complexity or visual noise.
  </p>
</div>


      <div  reveal [revealDelay]="0.18" class="card pad reveal">
        <h3 class="t">Quick facts</h3>
        <div class="facts">
          <div class="f"><span>Role</span><b>{{data.role}}</b></div>
          <div class="f"><span>Location</span><b>{{data.location}}</b></div>
          <div class="f"><span>Focus</span><b>Angular • UI Architecture • APIs • Analytics</b></div>
        </div>
        <div class="divider"></div>
        <div class="actions">
          <a class="btn primary" [href]="data.links.resumeUrl" target="_blank" rel="noreferrer">Download Resume</a>
          <a class="btn" [href]="data.links.github" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pad{ padding: 18px; }
    .t{ margin: 0 0 12px; font-size: 16px; }
    .facts{ display:grid; gap: 12px; }
    .f{ display:grid; gap: 4px; }
    .f span{ color: var(--muted); font-size: 13px; }
    .f b{ font-size: 14px; font-weight: 650; }
    .actions{ display:flex; gap: 12px; flex-wrap: wrap; }
  `]
})
export class AboutComponent { data = PORTFOLIO; }
