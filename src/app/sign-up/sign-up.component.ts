import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  standalone:true,
  imports: [FormsModule,RouterLink],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css',
})
export class SignUpComponent 
{
       name!:string;
       contact!:string;
       city!:string;

       router = inject(Router);

       onSubmit()
       {
        console.log(
                       {
                        name: this.name,
                        contact: this.contact,
                        city: this.city,
                       }
                   );

             this.router.navigate([""],{replaceUrl:true});
       }
}
