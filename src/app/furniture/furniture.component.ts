import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from './Product.service';


@Component({
  selector: 'app-furniture',
  imports: [RouterLink],
  standalone:true,
  templateUrl: './furniture.component.html',
  styleUrl: './furniture.component.css',
})
export class FurnitureComponent 
{
    productService=inject(ProductService);
    furniture = this.productService.furniture;

}
