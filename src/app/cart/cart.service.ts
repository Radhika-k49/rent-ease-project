import { Injectable } from '@angular/core';
import { Product } from '../furniture/Product.model';

@Injectable({
  providedIn: 'root',
})
export class CartService
 {
  cart: Product[] = [];
  updatedCart:Product[] = [];

  addProduct(product: Product)
   {
    this.cart.push(product);
   }

   updateCart()
   {
    this.cart = this.updatedCart;
   }
}
  

