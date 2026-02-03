import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { About } from '../about/about';
import { Projects } from '../projects/projects';
import { Experience } from '../experience/experience';
import { Contact } from '../contact/contact';
import { Skills } from '../skills/skills';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, About, Projects, Experience, Contact, Skills],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
