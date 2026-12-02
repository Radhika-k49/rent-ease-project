import { Component, effect, inject, Input, input, OnInit, signal } from '@angular/core';
import { ProductService } from '../furniture/Product.service';
import { Product } from '../furniture/Product.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sub-category',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './sub-category.component.html',
  styleUrl: './sub-category.component.css',
})
export class SubCategoryComponent
{
    // @Input() type!:string;
    type=input<string|undefined>();
    productService = inject(ProductService);
    products!:Product[];

    constructor()
    {
      effect(()=>this.products = this.productService.getProducts(this.type));
    }

}
