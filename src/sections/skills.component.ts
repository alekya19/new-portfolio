import { Component } from "@angular/core";
import { NgFor } from "@angular/common";
import { PORTFOLIO } from "../data/portfolio.data";
import { RevealDirective } from "../app/shared/reveal.directive";

@Component({
  selector: "app-skills",
  standalone: true,
  imports: [RevealDirective, NgFor],
  template: `
    <div class="kicker reveal" reveal >Skills</div>
    <h2 class="h2 reveal" reveal>Tech I use to ship reliably</h2>

    <div class="grid grid-3">
      <div class="card proj hover-glow" reveal [revealDelay]="i * 0.08" class="card box reveal" *ngFor="let s of data.skills; let i = index">
        <div class="head">{{s.group}}</div>
        <div class="tags">
          <span class="tag" *ngFor="let it of s.items">{{it}}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .box{ padding: 16px; }
    .head{ font-weight: 700; margin-bottom: 10px; letter-spacing: -.2px; }
    .tags{ display:flex; flex-wrap:wrap; gap: 10px; }
    .tag{
      font-size: 13px;
      color: rgba(255,255,255,.78);
      padding: 8px 10px;
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,.10);
      background: rgba(255,255,255,.05);
    }
  `]
})
export class SkillsComponent { data = PORTFOLIO; }
