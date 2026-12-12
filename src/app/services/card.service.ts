import { Injectable } from '@angular/core';
import { WishService } from './wish.service';

const URL = 'https://firestore.googleapis.com/v1/projects/birthday-189ff/databases/(default)/documents/cards';

@Injectable({ providedIn: 'root' })
export class CardService {
  constructor(private wish: WishService) {}

  async getCards(): Promise<any[]> {
    const res = await this.wish.secureFetch(URL + '?pageSize=50&orderBy=createdAt%20desc');
    if (!res.ok) throw new Error('load failed');
    const data = await res.json();
    return (data.documents || []).map((d: any) => ({
      name: d.fields.name.stringValue,
      date: d.fields.date.stringValue,
      message: d.fields.message.stringValue,
      photo: d.fields.photo.stringValue,
      by: d.fields.by.stringValue,
    }));
  }

  async addCard(card: any) {
    const user = this.wish.user;
    const res = await fetch(URL, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + user.token, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          uid: { stringValue: user.uid },
          by: { stringValue: user.name },
          name: { stringValue: card.name },
          date: { stringValue: card.date },
          message: { stringValue: card.message },
          photo: { stringValue: card.photo },
          createdAt: { timestampValue: new Date().toISOString() },
        },
      }),
    });
    if (!res.ok) throw new Error('send failed');
  }
}