import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
  services = [
    {
      icon: '❄️',
      title: 'Kylinstallation',
      description: 'Vi installerar och underhåller kylsystem för hem och verksamheter.',
      items: ['Installation av kylskåp', 'Kommersiella kyllösningar', 'Underhåll & service', 'Felsökning & reparation'],
    },
    {
      icon: '💨',
      title: 'Ventilation',
      description: 'Ett bra ventilationssystem är grunden för ett hälsosamt inomhusklimat.',
      items: ['FTX-system', 'Mekanisk ventilation', 'Rensning & filterbyten', 'Energioptimering'],
    },
    {
      icon: '🌡️',
      title: 'Värmepumpar',
      description: 'Sänk dina uppvärmningskostnader med en modern värmepump.',
      items: ['Luft-luftvärmepump', 'Luft-vattenvärmepump', 'Bergvärme', 'Injustering & optimering'],
    },
  ];
}