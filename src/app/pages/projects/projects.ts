import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects {

  selectedProject: any = null;

  projects = [
    {
      title: 'Angular Dashboard',
      description: 'Responsive KPI dashboard with charts.',
      tech: 'Angular, TypeScript, Chart.js',
      details: 'Built reusable components, handled chart lifecycle, and deployed using GitHub Pages.',
      github: 'https://github.com/Farzana117/angular-dashboard-charts',
      live: 'https://farzana117.github.io/angular-dashboard-charts/',
      why: 'I built this project to demonstrate how real-world Angular applications handle dashboard-style UIs. The focus was on creating reusable components, managing component lifecycle for charts, and building responsive layouts commonly used in business and analytics applications.'
    },
    {
      title: 'Trilingual Quote Generator',
      description: 'Multilingual Angular application.',
      tech: 'Angular, SCSS',
      details: 'Implemented language switching, modular SCSS, and accessibility-aware layouts.',
      github: 'https://github.com/Farzana117/Triligual-Quote-Generator-using-Angular',
      live: 'https://farzana117.github.io/Triligual-Quote-Generator-using-Angular/',
      why: 'This project was created to showcase internationalisation and dynamic UI behaviour in Angular. It demonstrates how applications can support multiple languages while maintaining clean component structure, scalable styling, and accessibility-aware layouts.'
    },
    {
      title: 'Hospital Management UI',
      description: 'React-based UI for hospital data.',
      tech: 'React, JavaScript',
      details: 'Built responsive UI screens and client-side routing.',
      github: 'https://github.com/Farzana117/react-hms',
      why: 'I developed this project to practice building structured, multi-screen user interfaces using React. The focus was on clean component composition, client-side routing, and responsive layouts for data-driven applications.'
    }
  ];

  openProject(project: any) {
    this.selectedProject = project;
  }

  closeModal() {
    this.selectedProject = null;
  }
}
