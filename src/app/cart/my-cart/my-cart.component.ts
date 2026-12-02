import { Component, inject } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from '../../furniture/Product.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-my-cart',
  imports: [RouterLink],
  templateUrl: './my-cart.component.html',
  styleUrl: './my-cart.component.css',
})
export class MyCartComponent
{
    cartService = inject(CartService);
    myCart!: Product[];
    updatedCart!:Product[];
    get cart()
    {
    this.myCart = this.cartService.cart;
    return this.myCart;
    }

    onClickRemove(id:string)
      {
           this.updatedCart= this.cart.filter((p)=>p.prodId!==id);
           this.cartService.updatedCart = this.updatedCart;
           this.cartService.updateCart();
      }
}
