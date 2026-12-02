import { Component, inject, input, OnInit } from '@angular/core';
import { ProductService } from '../furniture/Product.service';
import { Product } from '../furniture/Product.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent implements OnInit
{
    productService=inject(ProductService);
     prodId=input();
     selectedProduct?:Product;
     
     ngOnInit(): void
     {
       this.selectedProduct=this.productService.allproducts.find((p)=>p.prodId===this.prodId())
     }
}
