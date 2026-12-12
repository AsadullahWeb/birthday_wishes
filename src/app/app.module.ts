import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { WishesComponent } from './pages/wishes/wishes.component';
import { AccountComponent } from './pages/account/account.component';
import { SurpriseComponent } from './pages/surprise/surprise.component';
import { CelebrateComponent } from './pages/celebrate/celebrate.component';

@NgModule({
  declarations: 
  [AppComponent,
     HomeComponent,
     WishesComponent,
     AccountComponent,
     SurpriseComponent,
     CelebrateComponent],
  imports: [BrowserModule, 
    FormsModule,
     AppRoutingModule],
  bootstrap: [AppComponent],
})
export class AppModule {}
