import { Component } from '@angular/core';

@Component({
  selector: 'app-reviews',
  imports: [],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css'
})
export class Reviews {
  reviews = [
    { name: 'Anna Lindqvist',  location: 'Stockholm',  service: 'Värmepump',      text: 'Otroligt proffsig service från start till slut. Montören var punktlig och lämnade allt städat efter sig.' },
    { name: 'Marcus Eriksson', location: 'Sollentuna', service: 'Ventilation',     text: 'Snabb och kunnig. Förklarade allt tydligt och gav ärliga råd om vad vi faktiskt behövde. Rekommenderas!' },
    { name: 'Sara Johansson',  location: 'Täby',       service: 'Kylinstallation', text: 'Hade problem med kylen i restaurangen. Kylvison kom samma dag och löste problemet på nolltid.' },
    { name: 'Peter Holm',      location: 'Lidingö',    service: 'Värmepump',      text: 'Tredje vintern med vår värmepump nu och det fungerar felfritt. Vi har sparat pengar varje månad sedan dess.' },
    { name: 'Karin Bergström', location: 'Danderyd',   service: 'Ventilation',     text: 'Tydligt offert, inga dolda kostnader. Jobbet utfördes snabbt och ordentligt. Mycket nöjd!' },
    { name: 'Johan Nilsson',   location: 'Nacka',      service: 'Kylinstallation', text: 'Kompetent och trevligt bemötande. Tar sig tid att förklara hur allt fungerar. Nöjd kund!' },
  ];
}