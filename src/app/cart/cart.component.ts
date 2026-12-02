import { Component, DestroyRef, inject, input, OnInit} from '@angular/core';
import { Product } from '../furniture/Product.model';
import { ProductService } from '../furniture/Product.service';
import { CartService } from './cart.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
  imports: [RouterLink],
})
export class CartComponent implements OnInit
{
     cart:Product[] = [];
     productService = inject(ProductService);
     cartService= inject(CartService);
     destroyRef=inject(DestroyRef);
     prodId = input();
     addProduct!:Product;
     
      ngOnInit()
     {
       this.addProduct=this.productService.allproducts.find((p)=>p.prodId===this.prodId())!;
      //  this.cart.push(this.addProduct);
      this.cartService.addProduct(this.addProduct);
      this.cart = this.cartService.cart;
       this.destroyRef.onDestroy(()=> this.cart=[]);
       console.log(this.cart);
    }
    
      onClickRemove(id:string)
      {
            this.cart= this.cart.filter((p)=>p.prodId!==id);
            this.cartService.cart = this.cart;
            console.log(this.cart);
      }
}
