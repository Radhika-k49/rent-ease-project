import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SignInService 
{
  logIn=signal<string|undefined>(undefined);
  
}
