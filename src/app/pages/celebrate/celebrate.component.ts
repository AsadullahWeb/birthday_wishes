import { Component, OnInit } from '@angular/core';
import { CardService } from '../../services/card.service';
import { WishService } from '../../services/wish.service';

@Component({
  selector: 'app-celebrate',
  templateUrl: './celebrate.component.html',
  styleUrls: ['./celebrate.component.css'],
})
export class CelebrateComponent implements OnInit {
  cards: any[] = [];
  form = { name: '', date: '', message: '', photo: '' };
  busy = false;
  error = '';

  constructor(private service: CardService, public wish: WishService) {}

  ngOnInit() { this.load(); }

  async load() {
    try {
      const list = await this.service.getCards();
      this.cards = list.map(c => ({ ...c, days: this.daysLeft(c.date) }));
    } catch {
      this.cards = [];
      this.error = 'Cards are private 🔒';
    }
  }

  daysLeft(date: string) {
    const [, m, d] = date.split('-').map(Number);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let next = new Date(now.getFullYear(), m - 1, d);
    if (next < today) next = new Date(now.getFullYear() + 1, m - 1, d);
    return Math.round((next.getTime() - today.getTime()) / 86400000);
  }

  // Photo ko chhota karta hai taake save ho sake
  pickPhoto(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 600 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
      this.form.photo = canvas.toDataURL('image/jpeg', 0.7);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  }

  async create() {
    if (!this.form.name.trim() || !this.form.date || !this.form.message.trim()) {
      this.error = 'Please fill name, date and message.';
      return;
    }
    this.busy = true;
    this.error = '';
    try {
      await this.service.addCard(this.form);
      this.form = { name: '', date: '', message: '', photo: '' };
      await this.load();
    } catch {
      this.error = 'Could not save. Log in again or use a smaller photo.';
    }
    this.busy = false;
  }
}