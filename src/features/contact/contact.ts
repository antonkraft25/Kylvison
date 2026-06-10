import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  submitted = signal(false);

  form = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  };

  services = ['Kylinstallation', 'Ventilation', 'Värmepump', 'Underhåll & service', 'Annat'];

  onSubmit() {
    if (!this.form.name || !this.form.email || !this.form.message) return;

    const subject = encodeURIComponent(`Förfrågan från ${this.form.name}`);
    const body = encodeURIComponent(
      `Namn: ${this.form.name}\nE-post: ${this.form.email}\nTelefon: ${this.form.phone || 'Ej angiven'}\nTjänst: ${this.form.service || 'Ej angiven'}\n\n${this.form.message}`
    );

    window.location.href = `mailto:din@email.se?subject=${subject}&body=${body}`;
    this.submitted.set(true);
  }

  reset() {
    this.submitted.set(false);
    this.form = { name: '', email: '', phone: '', service: '', message: '' };
  }
}