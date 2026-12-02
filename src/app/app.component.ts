import { Component, inject, signal,effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import {SignInService} from './sign-in/sign-in.service';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [HeaderComponent, FooterComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent
 {
  protected title = 'rent-ease';
  logIn=signal<string|undefined>(undefined);
  signIn=inject(SignInService);
   constructor() {
    effect(() => {
      this.logIn.set(this.signIn.logIn());
    });
  }

}
