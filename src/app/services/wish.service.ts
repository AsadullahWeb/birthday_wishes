import { Injectable } from '@angular/core';

const API_KEY = 'AIzaSyC0cwLNiDbiO3HY5xoqBPlY7MvCB9-7NB0';
const PROJECT_ID = 'birthday-189ff';
const OWNER_UID = 'XzBamQzDPhNoDfyENtyXV5Ky9bL2';
const BASE = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents';

@Injectable({ providedIn: 'root' })
export class WishService {
  user: any = JSON.parse(localStorage.getItem('user') || 'null');

  get isOwner() { return !!this.user && this.user.uid === OWNER_UID; }

  async login(isNew: boolean, name: string, email: string, password: string) {
    const action = isNew ? 'signUp' : 'signInWithPassword';
    const data = await this.auth(action, { email, password, returnSecureToken: true });
    if (isNew) await this.auth('update', { idToken: data.idToken, displayName: name });
    this.setUser({ uid: data.localId, token: data.idToken, name: isNew ? name : data.displayName || 'Friend' });
  }

  logout() { this.setUser(null); }

  // Login token ke saath data lata hai
  async secureFetch(url: string) {
    const headers: any = this.user && this.user.token ? { Authorization: 'Bearer ' + this.user.token } : {};
    let res = await fetch(url, { headers });
    if (res.status === 401) {
      this.logout();
      res = await fetch(url);
    }
    if (res.status === 403) throw new Error('private');
    return res;
  }

  async getWishes(): Promise<any[]> {
    const res = await this.secureFetch(BASE + '/wishes?pageSize=100&orderBy=createdAt%20desc');
    if (!res.ok) throw new Error('load failed');
    const data = await res.json();
    return (data.documents || []).map((d: any) => ({
      name: d.fields.name.stringValue,
      text: d.fields.text.stringValue,
    }));
  }

  async addWish(text: string) {
    await this.write(BASE + '/wishes', 'POST', {
      uid: { stringValue: this.user.uid },
      name: { stringValue: this.user.name },
      text: { stringValue: text },
      createdAt: { timestampValue: new Date().toISOString() },
    });
  }

  async isPublic() {
    const res = await fetch(BASE + '/settings/site');
    if (!res.ok) return false;
    const data = await res.json();
    return data.fields.public.booleanValue === true;
  }

  async setPublic(value: boolean) {
    await this.write(BASE + '/settings/site', 'PATCH', { public: { booleanValue: value } });
  }

  private async write(url: string, method: string, fields: any) {
    const res = await fetch(url, {
      method,
      headers: { Authorization: 'Bearer ' + this.user.token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields }),
    });
    if (!res.ok) throw new Error('save failed');
  }

  private async auth(action: string, body: any) {
    const res = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:' + action + '?key=' + API_KEY,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error('auth failed');
    return res.json();
  }

  private setUser(user: any) {
    this.user = user;
    localStorage.setItem('user', JSON.stringify(user));
  }
}