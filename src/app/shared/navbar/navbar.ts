import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {

  activeSection = 'home';

  @HostListener('window:scroll', [])
  onScroll() {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('section')
    );

    const navbarOffset = 110;
    const scrollPos = window.scrollY + navbarOffset;

    // ✅ 1. Handle bottom-of-page explicitly
    const isAtBottom =
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;

    if (isAtBottom) {
      this.activeSection = sections[sections.length - 1].id;
      return;
    }

    // ✅ 2. Normal scroll logic
    let current = sections[0].id;

    for (const section of sections) {
      if (scrollPos >= section.offsetTop) {
        current = section.id;
      } else {
        break;
      }
    }

    this.activeSection = current;
  }
}
