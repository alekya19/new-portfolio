import { Component, Input } from "@angular/core";
import { NgFor, NgIf } from "@angular/common";
import { PORTFOLIO } from "../data/portfolio.data";
import { RevealDirective } from "../app/shared/reveal.directive";

@Component({
  selector: "app-projects",
  standalone: true,
  imports: [NgFor, NgIf, RevealDirective],
  template: `
    <div class="kicker reveal">Projects</div>
    <h2 class="h2 reveal">Selected work</h2>

    <div class="grid grid-3">
      <article class="card proj hover-glow" reveal  *ngFor="let p of data.projects;let i = index  ">
        <div class="name">{{p.name}}</div>
        <p class="p">{{p.description}}</p>
        <div class="tech">
          <span class="tag" *ngFor="let t of p.tech">{{t}}</span>
        </div>

        <div class="actions">
          <a class="btn primary" *ngIf="p.live" [href]="p.live" target="_blank" rel="noreferrer">Live</a>
          <a class="btn" *ngIf="p.repo" [href]="p.repo" target="_blank" rel="noreferrer">Code</a>
        </div>
      </article>
    </div>
  `,
  styles: [`
    .proj{ padding: 16px; transition: transform .18s ease, border-color .18s ease; }
    .proj:hover{ transform: translateY(-3px); border-color: rgba(124,58,237,.35); }
    .name{ font-weight: 800; letter-spacing: -.2px; margin-bottom: 8px; }
    .tech{ display:flex; flex-wrap:wrap; gap: 10px; margin: 12px 0; }
    .tag{
      font-size: 12.5px;
      padding: 7px 10px;
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,.10);
      background: rgba(255,255,255,.05);
      color: rgba(255,255,255,.78);
    }
    .actions{ display:flex; gap: 10px; flex-wrap: wrap; margin-top: 10px; }
  `]
})
export class ProjectsComponent { 
  @Input() revealStaggerIndex = 0;
  data = PORTFOLIO;
 }
