import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Services } from "../features/services/services";
import { About } from "../features/about/about";
import { Hero } from "../features/hero/hero";
import { Navbar } from "../features/navbar/navbar";
import { Contact } from "../features/contact/contact";
import { Reviews } from "../features/reviews/reviews";
import { Footer } from "../features/footer/footer";

@Component({
  selector: 'app-root',
  imports: [Services, About, Hero, Navbar, Contact, Reviews, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client');
}
