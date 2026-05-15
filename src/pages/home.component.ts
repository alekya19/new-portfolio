import { Component } from "@angular/core";
import { NavbarComponent } from "../layout/navbar.component";
import { FooterComponent } from "../layout/footer.component";
import { HeroComponent } from "../sections/hero.component";
import { AboutComponent } from "../sections/about.component";
import { SkillsComponent } from "../sections/skills.component";
import { ExperienceComponent } from "../sections/experience.component";
import { ProjectsComponent } from "../sections/projects.component";
import { ContactComponent } from "../sections/contact.component";

@Component({
    standalone: true,
    imports: [
        NavbarComponent,
        FooterComponent,
        HeroComponent,
        AboutComponent,
        SkillsComponent,
        ExperienceComponent,
        ProjectsComponent,
        ContactComponent
    ],
    template: `
    <app-navbar />
    <main>
      <section id="home" class="section"><div class="container"><app-hero /></div></section>
      <section id="about" class="section"><div class="container"><app-about /></div></section>
      <section id="skills" class="section"><div class="container"><app-skills /></div></section>
      <section id="experience" class="section"><div class="container"><app-experience /></div></section>
      <section id="projects" class="section section-wrap">
  <div class="blob one parallax"></div>
  <div class="blob two parallax"></div>

  <div class="container">
    <app-projects></app-projects>
  </div>
</section>
      <section id="contact" class="section"><div class="container"><app-contact /></div></section>
      <app-footer />
    </main>
  `
})
export class HomeComponent { }
