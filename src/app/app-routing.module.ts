import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { WishesComponent } from './pages/wishes/wishes.component';
import { AccountComponent } from './pages/account/account.component';
import { CelebrateComponent } from './pages/celebrate/celebrate.component';
import { SurpriseComponent } from './pages/surprise/surprise.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'wishes', component: WishesComponent },
  { path: 'account', component: AccountComponent },
  { path: 'celebrate', component: CelebrateComponent },
  { path: 'surprise', component: SurpriseComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}