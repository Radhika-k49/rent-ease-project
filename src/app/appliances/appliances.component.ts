import { Component, inject } from '@angular/core';
import { ProductService } from '../furniture/Product.service';
import { RouterLink} from '@angular/router'

@Component({
  selector: 'app-appliances',
  imports: [RouterLink],
  standalone:true,
  templateUrl: './appliances.component.html',
  styleUrl: './appliances.component.css',
})
export class AppliancesComponent 
{
   productService=inject(ProductService);
   appliance = this.productService.appliance;
}
