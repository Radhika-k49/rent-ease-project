import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import{Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-sign-in',
  standalone:true,
  imports: [FormsModule,RouterLink],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css',
})
export class SignInComponent 
{ 
      name!:string;
      contact!:string;

       router = inject(Router);

       onSubmit()
       {
        console.log(
                       {
                        name: this.name,
                        contact: this.contact,
                       }
                   );

             this.router.navigate([""],{replaceUrl:true});
       }
}
