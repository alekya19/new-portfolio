import {
  Component,
  AfterViewInit,
  OnInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  ViewChildren,
  QueryList,
  ElementRef
} from "@angular/core";
import { isPlatformBrowser, NgFor } from "@angular/common";
import { LenisService } from "../core/lenis.service";
import { PORTFOLIO } from "../data/portfolio.data";

type NavItem = { id: string; label: string };

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [NgFor],
  template: `
    <header class="nav">
      <div class="progress" [style.transform]="'scaleX(' + progress + ')'"></div>

      <div class="container row">
        <a class="brand" (click)="go('home', $event)">{{ data.name }}</a>

        <nav class="links">
          <span
            class="pill"
            [style.transform]="'translateX(' + pillX + 'px)'"
            [style.width.px]="pillW"
            [style.opacity]="pillW > 0 ? 1 : 0">
          </span>

          <button
            *ngFor="let item of items"
            #navLink
            type="button"
            class="link"
            [attr.data-id]="item.id"
            (click)="go(item.id, $event)">
            {{ item.label }}
          </button>
        </nav>

        <div class="actions">
          <a class="btn" [href]="data.links.github" target="_blank" rel="noreferrer">GitHub</a>
          <a class="btn primary" [href]="data.links.resumeUrl" target="_blank" rel="noreferrer">Resume</a>
          <button class="btn" type="button" (click)="cycleTheme()">Theme</button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .nav{
      position:fixed; top:0; left:0; right:0; z-index:50;
      background: rgba(7,10,18,.55);
      border-bottom: 1px solid rgba(255,255,255,.08);
      backdrop-filter: blur(14px);
    }
    .progress{
      position:absolute; left:0; right:0; top:0;
      height:2px;
      transform-origin:left;
      background: linear-gradient(90deg, var(--accent), #60a5fa, var(--accent2));
    }
    .row{ display:flex; align-items:center; justify-content:space-between; gap:14px; padding:12px 0; }
    .brand{ font-weight:750; letter-spacing:-.2px; cursor:pointer; text-decoration:none; white-space:nowrap; }

    .links{
      position:relative;
      display:none;
      gap:6px;
      align-items:center;
      padding:6px;
      border-radius:16px;
      border:1px solid rgba(255,255,255,.10);
      background: rgba(255,255,255,.03);
      overflow:hidden;
    }
    @media (min-width: 860px){ .links{ display:flex; } }

    .pill{
      position:absolute;
      left:0;
      top:6px;
      bottom:6px;
      border-radius:12px;
      background: rgba(124,58,237,.18);
      border:1px solid rgba(124,58,237,.35);
      box-shadow: 0 10px 30px rgba(124,58,237,.18);
      transition: transform .28s cubic-bezier(.2,.8,.2,1),
                  width .28s cubic-bezier(.2,.8,.2,1),
                  opacity .2s ease;
      pointer-events:none;
    }

    .link{
      position:relative;
      z-index:1;
      cursor:pointer;
      color: rgba(255,255,255,.72);
      background:transparent;
      border:0;
      padding:8px 12px;
      border-radius:12px;
      white-space:nowrap;
      font:inherit;
      user-select:none;
      transition: color .2s ease;
    }
    .link:hover{ color: rgba(255,255,255,.92); }

    .actions{ display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
  `]
})
export class NavbarComponent implements OnInit, AfterViewInit, OnDestroy {
  data = PORTFOLIO;

  items: NavItem[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" }
  ];

  progress = 0;

  themes = ["midnight", "ocean", "ember"];
  idx = 0;

  activeId: string = "home";
  pillX = 0;
  pillW = 0;

  @ViewChildren("navLink", { read: ElementRef })
  navLinks!: QueryList<ElementRef<HTMLElement>>;

  private isBrowser: boolean;

  private sectionMeta: { id: string; top: number; bottom: number }[] = [];
  private rafScroll = 0;
  private scrollHandler?: () => void;
  private resizeHandler?: () => void;

  constructor(
    private lenis: LenisService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    const t = localStorage.getItem("theme");
    if (t) {
      document.documentElement.setAttribute("data-theme", t);
      const found = this.themes.indexOf(t);
      if (found >= 0) this.idx = found;
    } else {
      document.documentElement.setAttribute("data-theme", this.themes[this.idx]);
    }
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Lenis for smooth scroll on click
    this.lenis.init();

    // wait for main sections to exist, then compute offsets
    this.waitForSectionsThenInit();
  }

  ngOnDestroy(): void {
    if (this.rafScroll) cancelAnimationFrame(this.rafScroll);
    if (this.scrollHandler) window.removeEventListener("scroll", this.scrollHandler);
    if (this.resizeHandler) window.removeEventListener("resize", this.resizeHandler);
  }

  go(id: string, ev?: Event): void {
    ev?.preventDefault?.();
    (ev?.target as HTMLElement | undefined)?.blur?.();

    // immediate feedback on click
    this.activeId = id;
    this.updatePill(id);

    // smooth scroll
    this.lenis.scrollTo(`#${id}`, -78);
  }

  cycleTheme(): void {
    if (!this.isBrowser) return;

    this.idx = (this.idx + 1) % this.themes.length;
    const next = this.themes[this.idx];
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);

    // theme can change spacing slightly
    setTimeout(() => {
      this.computeSectionMeta();
      this.updateFromScroll();
    }, 50);
  }

  // -----------------------------
  // Core logic
  // -----------------------------

  private waitForSectionsThenInit(): void {
    const tryInit = () => {
      const allFound = this.items.every(i => !!document.getElementById(i.id));
      if (!allFound) return false;

      // compute offsets + place pill
      this.computeSectionMeta();
      this.updatePill(this.activeId);

      // update once on load
      this.updateFromScroll();

      // scroll listener (throttled via rAF)
      this.scrollHandler = () => {
        if (this.rafScroll) return;
        this.rafScroll = requestAnimationFrame(() => {
          this.rafScroll = 0;
          this.updateFromScroll();
        });
      };
      window.addEventListener("scroll", this.scrollHandler, { passive: true });

      // resize -> recompute offsets
      this.resizeHandler = () => {
        this.computeSectionMeta();
        this.updateFromScroll();
        this.updatePill(this.activeId);
      };
      window.addEventListener("resize", this.resizeHandler, { passive: true });

      // also recompute after things settle (images/fonts)
      setTimeout(() => { this.computeSectionMeta(); this.updateFromScroll(); }, 400);
      setTimeout(() => { this.computeSectionMeta(); this.updateFromScroll(); }, 1200);

      return true;
    };

    // try now, else poll a few times
    if (tryInit()) return;

    let tries = 0;
    const timer = window.setInterval(() => {
      tries++;
      if (tryInit() || tries > 40) { // ~2s max
        window.clearInterval(timer);
      }
    }, 50);
  }

  private computeSectionMeta(): void {
    const headerOffset = 90; // tweak if needed
    const meta: { id: string; top: number; bottom: number }[] = [];

    for (const item of this.items) {
      const el = document.getElementById(item.id);
      if (!el) continue;

      const top = el.offsetTop - headerOffset - 8;
      const bottom = top + el.offsetHeight;
      meta.push({ id: item.id, top, bottom });
    }

    meta.sort((a, b) => a.top - b.top);
    this.sectionMeta = meta;
  }

  private updateFromScroll(): void {
    // progress
    const doc = document.documentElement;
    const top = doc.scrollTop || document.body.scrollTop || 0;
    const max = doc.scrollHeight - doc.clientHeight;
    this.progress = max > 0 ? (top / max) : 0;

    // active section
    if (!this.sectionMeta.length) return;

    let current = this.sectionMeta[0].id;
    for (const s of this.sectionMeta) {
      if (top >= s.top && top < s.bottom) { current = s.id; break; }
      if (top >= s.bottom) current = s.id;
    }

    if (top < 40) current = "home";

    if (current !== this.activeId) {
      this.activeId = current;
      this.updatePill(current);
    }
  }

  private updatePill(id: string): void {
    if (!this.navLinks?.length) return;

    const el = this.navLinks
      .toArray()
      .map(r => r.nativeElement)
      .find(n => n.getAttribute("data-id") === id);

    if (!el) return;

    const parent = el.parentElement as HTMLElement;
    const pr = parent.getBoundingClientRect();
    const r = el.getBoundingClientRect();

    this.pillX = r.left - pr.left;
    this.pillW = r.width;
  }
}
