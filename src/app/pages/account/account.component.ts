import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { WishService } from '../../services/wish.service';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css'],
})
export class AccountComponent {
  isNew = true;
  name = '';
  email = '';
  password = '';
  error = '';
  busy = false;

  constructor(public service: WishService, private router: Router) {}

  async submit() {
    this.busy = true;
    this.error = '';
    try {
      await this.service.login(this.isNew, this.name.trim(), this.email, this.password);
      this.password = '';
      this.router.navigateByUrl('/wishes');
    } catch {
      this.error = this.isNew ? 'Could not create account.' : 'Wrong email or password.';
    }
    this.busy = false;
  }
}