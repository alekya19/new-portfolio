import { Component } from "@angular/core";
import { NgFor } from "@angular/common";
import { PORTFOLIO } from "../data/portfolio.data";
import { RevealDirective } from "../app/shared/reveal.directive";

@Component({
  selector: "app-experience",
  standalone: true,
  imports: [NgFor, RevealDirective],
  template: `
    <div class="kicker reveal" reveal>Experience</div>
    <h2 class="h2 reveal" reveal>What I’ve been building</h2>

    <div class="timeline"   >
      <div class="item card reveal proj hover-glow" reveal [revealDelay]="i * 0.08" *ngFor="let e of data.experience; let i = index">
        <div class="top">
          <div>
            <div class="role">{{e.title}}</div>
            <div class="meta">{{e.company}} • {{e.period}}</div>
          </div>
        </div>
        <ul>
          <li *ngFor="let p of e.points">{{p}}</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .timeline{ display:grid; gap: 16px; }
    .item{ padding: 16px; position:relative; }
    .role{ font-weight: 800; letter-spacing: -.2px; }
    .meta{ color: var(--muted); font-size: 13px; margin-top: 4px; }
    ul{ margin: 12px 0 0; padding-left: 18px; color: rgba(255,255,255,.80); }
    li{ margin: 8px 0; line-height: 1.55; }
  `]
})
export class ExperienceComponent { data = PORTFOLIO; }
