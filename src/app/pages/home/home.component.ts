import { Component, OnDestroy } from '@angular/core';
import { SITE } from '../../config';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnDestroy {
  site = SITE;
  hasPhoto = true;
  lit = true;
    selected = '';
  today = false;
  time: { label: string; value: number }[] = [];
  dateText = '';
  confetti: { left: number; delay: number; color: string }[] = [];

  private month = Number(SITE.birthday.split('-')[1]) - 1;
  private day = Number(SITE.birthday.split('-')[2]);
  private timer: any;

  constructor() {
    this.dateText = new Date(2000, this.month, this.day)
      .toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

    const colors = ['#d4af37', '#ffffff', '#f3d572', '#b08d2a'];
    for (let i = 0; i < 60; i++) {
      this.confetti.push({ left: (i * 37) % 100, delay: (i % 20) * 0.3, color: colors[i % 4] });
    }

    this.tick();
    this.timer = setInterval(() => this.tick(), 1000);
  }

  ngOnDestroy() { clearInterval(this.timer); }

  private tick() {
    // Pakistan time (UTC+5)
    const now = new Date(Date.now() + 5 * 60 * 60 * 1000);
    const year = now.getUTCFullYear();
    this.today = now.getUTCMonth() === this.month && now.getUTCDate() === this.day;
    let next = Date.UTC(year, this.month, this.day);
    if (next < now.getTime()) next = Date.UTC(year + 1, this.month, this.day);
    const s = Math.floor((next - now.getTime()) / 1000);
    this.time = [
      { label: 'Days', value: Math.floor(s / 86400) },
      { label: 'Hours', value: Math.floor(s / 3600) % 24 },
      { label: 'Minutes', value: Math.floor(s / 60) % 60 },
      { label: 'Seconds', value: s % 60 },
    ];
  }
}