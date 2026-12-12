import { Component } from '@angular/core';
import { SITE } from '../../config';

@Component({
  selector: 'app-surprise',
  templateUrl: './surprise.component.html',
  styleUrls: ['./surprise.component.css'],
})
export class SurpriseComponent {
  site = SITE;
  open = false;
  sparks = Array.from({ length: 24 }, (_, i) => i * 15);
  balloons = ['Smart', 'Kind', 'Funny', 'Amazing', 'Loyal', 'Sweet']
    .map(word => ({ word, popped: false }));
}