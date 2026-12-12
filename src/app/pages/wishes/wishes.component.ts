import { Component, OnInit } from '@angular/core';
import { WishService } from '../../services/wish.service';

@Component({
  selector: 'app-wishes',
  templateUrl: './wishes.component.html',
  styleUrls: ['./wishes.component.css'],
})
export class WishesComponent implements OnInit {
  wishes: any[] = [];
  text = '';
  error = '';
  busy = false;

  constructor(public service: WishService) {}

   isPrivate = false;
  shared = false;

  ngOnInit() { this.load(); }

  async load() {
    this.isPrivate = false;
    try {
      this.shared = await this.service.isPublic();
      this.wishes = await this.service.getWishes();
    } catch (e) {
      this.wishes = [];
      if ((e as Error).message === 'private') this.isPrivate = true;
      else this.error = 'Could not load wishes.';
    }
  }

  async toggleShare() {
    try {
      await this.service.setPublic(!this.shared);
      this.shared = !this.shared;
    } catch {
      this.error = 'Please log out and log in again.';
    }
  }

  async send() {
    const value = this.text.trim();
    if (!value || this.busy) return;
    this.busy = true;
    this.error = '';
    try {
      await this.service.addWish(value);
      this.text = '';
      await this.load();
    } catch {
      this.error = 'Wish not sent. Please log out, log in again and retry.';
    }
    this.busy = false;
  }
}