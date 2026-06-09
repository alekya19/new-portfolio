import {
  Component,
  ElementRef,
  AfterViewInit,
  ViewChild,
  OnDestroy,
  Inject,
  PLATFORM_ID
} from "@angular/core";
import { isPlatformBrowser, NgIf, NgFor } from "@angular/common";
import * as THREE from "three";
import { PORTFOLIO } from "../data/portfolio.data";
import { LenisService } from "../core/lenis.service";
import { ViewChildren, QueryList } from "@angular/core";
import gsap from "gsap";


@Component({
  selector: "app-hero",
  standalone: true,
  imports: [NgIf, NgFor],
  template: `
    <div class="hero">
      <!-- ✅ background canvas BEHIND text -->
      <div class="bg" >
        <!-- ✅ create canvas ONLY in browser (prevents hydration swap) -->
        <canvas  #cv></canvas>
      </div>

      <div class="content">
  <!-- LEFT -->
  <div class="left">
    <div class="kicker reveal" #introItem>✨ Available for Enterprise Frontend & Full-Stack Development</div>

    <h1 class="title reveal" #introItem>
      Hi, I’m <span class="grad">{{ data.name }}</span>.<br />
      I craft modern Angular experiences.
    </h1>

    <p class="sub reveal" #introItem>{{ data.summary }}</p>

    <div class="cta reveal" #introItem>
      <a class="btn primary" (click)="go('#projects')">View Projects</a>
      <a class="btn" [href]="data.links.linkedin" target="_blank" rel="noreferrer">LinkedIn</a>
      <a class="btn" [href]="data.links.email">Email</a>
    </div>

    <div class="chips reveal" #introItem>
      <span class="chip" *ngFor="let h of data.highlights">{{ h }}</span>
    </div>
  </div>

 <!-- RIGHT (ROUND PHOTO) -->
<div class="right" #introItem>
  <div class="avatarWrap">
    <span class="glowRing"></span>
    <span class="ringStroke"></span>

    <div class="avatar">
      <img src="assets/me.png" alt="Sai Alekya portrait" />
    </div>

    <!-- optional floating dots (like the sample) -->
    <span class="orb o1"></span>
    <span class="orb o2"></span>
    <span class="orb o3"></span>
  </div>
</div>

</div>


      <div class="glow"></div>
    </div>
  `,
  styles: [`
    .hero{
      position:relative;
      border-radius: 26px;
      overflow:hidden;
      min-height: 560px;
      display:flex;
      align-items:center;
    }

    /* ✅ canvas layer */
    .bg{
      position:absolute;
      inset:0;
      z-index:0;
      border-radius: 26px;
      border: 1px solid rgba(255,255,255,.08);
      /* IMPORTANT */
  background: radial-gradient(
    circle at 50% 50%,
    rgba(255,255,255,.035),
    rgba(255,255,255,.01)
  );
      pointer-events:none; /* ✅ never block clicks */
    }
    canvas{
      width:100%;
      height:100%;
      display:block;
      pointer-events:none;
    }

    /* ✅ content layer above */
    // .content{
    //   position:relative;
    //   z-index:2;
    //   padding: 34px 22px;
    //   max-width: 860px;
    // }

    .title{
      margin: 14px 0 12px;
      font-size: clamp(34px, 4.2vw, 56px);
      line-height: 1.05;
      letter-spacing: -.8px;
    }
    .grad{
      background: linear-gradient(90deg, var(--accent), #60a5fa, var(--accent2));
      -webkit-background-clip:text;
      background-clip:text;
      color: transparent;
    }
    .sub{ max-width: 720px; font-size: 16px; color: var(--muted); line-height: 1.7; }
    .cta{ display:flex; flex-wrap:wrap; gap: 12px; margin-top: 16px; }
    .chips{ display:flex; flex-wrap:wrap; gap: 10px; margin-top: 18px; }
    .chip{
      padding: 8px 10px;
      border-radius: 999px;
      background: rgba(255,255,255,.05);
      border: 1px solid rgba(255,255,255,.10);
      color: rgba(255,255,255,.78);
      font-size: 13px;
    }

    .glow{
      position:absolute;
      inset:auto -120px -180px -120px;
      height: 420px;
      background: radial-gradient(circle at 50% 50%, rgba(124,58,237,.35), transparent 60%);
      filter: blur(18px);
      z-index:1;
      pointer-events:none;
    }
/* layout (if you already added grid layout earlier, keep it)
   If not, add these minimal rules: */
.content{
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 26px;
  align-items: center;
  z-index:2;
}
.right{ display:flex; justify-content:flex-end; }

/* round photo wrapper */
.avatarWrap{
  position: relative;
  width: 320px;
  height: 320px;
  display:grid;
  place-items:center;
  animation: floaty 7s ease-in-out infinite;
}

@keyframes floaty{
  0%,100%{ transform: translateY(0); }
  50%{ transform: translateY(-10px); }
}

/* soft gradient glow behind */
.glowRing{
  position:absolute;
  inset: -24px;
  border-radius: 999px;
  background:
    radial-gradient(circle at 30% 20%, rgba(124,58,237,.55), transparent 58%),
    radial-gradient(circle at 70% 80%, rgba(96,165,250,.45), transparent 58%),
    radial-gradient(circle at 50% 50%, rgba(255,255,255,.08), transparent 60%);
  filter: blur(22px);
  opacity: .95;
  pointer-events:none;
}

/* thin ring stroke like premium UI */
.ringStroke{
  position:absolute;
  inset: -6px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.14);
  background: linear-gradient(90deg, rgba(124,58,237,.14), rgba(96,165,250,.12));
  pointer-events:none;
}

/* actual circular image container */
.avatar{
  position: relative;
  width: 280px;
  height: 280px;
  border-radius: 999px;
  overflow:hidden;
  border: 1px solid rgba(255,255,255,.12);
  background: rgba(255,255,255,.03);
  box-shadow: 0 22px 70px rgba(0,0,0,.35);
}

/* image settings for “slightly zoomed out” */
.avatar img{

  width: 100%;
  height: 100%;

  /* 🔥 key changes */
  object-fit: contain;     /* ensures full face fits inside circle */
  object-position: center;
  padding: 10px;           /* breathing room inside the circle */

  /* subtle polish */
  transform: scale(1);     /* no forced zoom */
  filter: saturate(1.02) contrast(1.02);
  display: block;            /* ✅ removes inline gaps */

  object-fit: cover;         /* fills the circle */
  object-position: center;   /* centers face */

  border-radius: 50%;        


}

/* little floating orbs (optional) */
.orb{
  position:absolute;
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: rgba(255,255,255,.18);
  border: 1px solid rgba(255,255,255,.18);
  backdrop-filter: blur(8px);
  box-shadow: 0 10px 30px rgba(0,0,0,.35);
  animation: orbit 6s ease-in-out infinite;
}

.o1{ top: 34px; right: 40px; background: rgba(124,58,237,.28); }
.o2{ bottom: 54px; left: 46px; background: rgba(96,165,250,.26); animation-delay: .6s; }
.o3{ bottom: 28px; right: 70px; background: rgba(255,255,255,.18); animation-delay: 1.2s; }

@keyframes orbit{
  0%,100%{ transform: translateY(0); }
  50%{ transform: translateY(-10px); }
}

/* responsive */
@media (max-width: 980px){
  .content{ grid-template-columns: 1fr; }
  .right{ justify-content:flex-start; margin-top: 18px; }
  .avatarWrap{ width: 280px; height: 280px; }
  .avatar{ width: 240px; height: 240px; }
}
/* ✅ content layer above */
.content{
  position:relative;
  z-index:2;

  /* full width grid inside hero */
  width: 100%;
  padding: 44px 34px;

  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 34px;
  align-items: center;

  /* keep it centered in the hero */
  max-width: 1180px;
  margin: 0 auto;
}

.left{
  min-width: 0;
  max-width: 760px; /* ✅ keeps text nicely aligned */
}

.right{
  display:flex;
  justify-content:flex-end;
  align-items:center;
}

/* keep hero consistent */
.hero{
  position:relative;
  border-radius: 26px;
  overflow:hidden;
  min-height: 560px;
  display:flex;
  align-items:center;
}

/* responsive: stack */
@media (max-width: 980px){
  .content{
    grid-template-columns: 1fr;
    padding: 34px 18px;
    gap: 22px;
  }
  .right{
    justify-content:flex-start;
  }
}
@media (max-width: 980px){
  .avatarWrap{ width: 280px; height: 280px; }
  .avatar{ width: 240px; height: 240px; }
}


  `]
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  data = PORTFOLIO;

  @ViewChild("cv", { static: false }) cv?: ElementRef<HTMLCanvasElement>;
@ViewChildren("introItem", { read: ElementRef })
introItems!: QueryList<ElementRef<HTMLElement>>;
  isBrowser: boolean;

  private renderer?: THREE.WebGLRenderer;
  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private points?: THREE.Points;
  private frameId = 0;

  private ro?: ResizeObserver;

  constructor(
    private lenis: LenisService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

 ngAfterViewInit(): void {
  if (!this.isBrowser) return;

  requestAnimationFrame(() => {
    // keep your three.js init
    if (this.cv?.nativeElement) {
      this.initThree();
      this.observeSize();
      this.animate();
    }

    // ✅ fade-up intro like gaurav
    const els = this.introItems?.toArray().map(x => x.nativeElement) ?? [];
    gsap.fromTo(
      els,
      { opacity: 0, y: 18, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
        clearProps: "transform,filter" // ✅ prevents weird resets later
      }
    );
  });
  this.waitForCanvas();
}
private waitForCanvas(retries = 0) {
  if (this.cv?.nativeElement) {
    this.initThreeSafe();
    return;
  }

  if (retries < 10) {
    requestAnimationFrame(() => this.waitForCanvas(retries + 1));
  } else {
    console.warn("Three.js canvas failed to initialize");
  }
}
private initThreeSafe() {
  try {
    this.initThree();
    this.observeSize();
    this.animate();

    // 🔥 force resize after layout settles
    setTimeout(() => this.onResize(), 50);
    setTimeout(() => this.onResize(), 300);

  } catch (e) {
    console.error("Three.js init failed, retrying…", e);

    setTimeout(() => {
      this.disposeThree();
      this.waitForCanvas();
    }, 200);
  }
}

private disposeThree() {
  cancelAnimationFrame(this.frameId);
  this.ro?.disconnect();
  this.renderer?.dispose();

  this.scene = undefined;
  this.camera = undefined;
  this.points = undefined;
  this.renderer = undefined;
}


  ngOnDestroy(): void {
    cancelAnimationFrame(this.frameId);
    this.ro?.disconnect();
    this.renderer?.dispose();
  }

  go(hash: string){ this.lenis.scrollTo(hash, -78); }

  private observeSize() {
    const el = this.cv!.nativeElement.parentElement!;
    this.ro = new ResizeObserver(() => this.onResize());
    this.ro.observe(el);
    this.onResize();
  }

  private initThree() {
    const canvas = this.cv!.nativeElement;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.scene = new THREE.Scene();

    // start with safe size
    const { w, h } = this.getSize();
    this.camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100);
    this.camera.position.z = 12;

    const geo = new THREE.BufferGeometry();
    const count = 1700;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.038,
      transparent: true,
      opacity: 0.92
    });

    this.points = new THREE.Points(geo, mat);
    this.scene.add(this.points);

    this.onResize();
  }

  private animate = () => {
    this.frameId = requestAnimationFrame(this.animate);
    if (!this.renderer || !this.scene || !this.camera || !this.points) return;

    this.points.rotation.y += 0.0010;
    this.points.rotation.x += 0.00035;

    this.renderer.render(this.scene, this.camera);
  };

  private onResize = () => {
    if (!this.renderer || !this.camera || !this.cv) return;

    const { w, h } = this.getSize();

    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  private getSize() {
    const el = this.cv!.nativeElement.parentElement!;
    const r = el.getBoundingClientRect();
    const w = Math.max(600, Math.floor(r.width));
    const h = Math.max(560, Math.floor(r.height)); // ✅ keep stable height
    return { w, h };
  }
}
