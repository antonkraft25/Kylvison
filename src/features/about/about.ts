import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  values = [
    { icon: '🔧', title: 'Hantverksskicklighet', text: 'Varje installation utförs med omsorg och precision – rätt gjort från första gången.' },
    { icon: '⚡', title: 'Snabb service', text: 'Vi förstår att din tid är värdefull. Snabb respons och effektivt arbete är vår standard.' },
    { icon: '🛡️', title: 'Garanterat arbete', text: 'Alla våra installationer levereras med garanti. Din trygghet är vår prioritet.' },
  ];
}