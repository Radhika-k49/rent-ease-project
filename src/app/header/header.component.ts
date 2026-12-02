import { Component,inject} from '@angular/core';
import{Router, RouterLink} from  '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../furniture/Product.service';

@Component({
  selector: 'app-header',
  standalone:true,
  imports: [RouterLink,FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent
{
  search!:string;
  type!:string;
  productService = inject(ProductService);
  router=inject(Router);
  getSearchValue()
  {
      this.type =  this.productService.getType(this.search);
      this.router.navigate(['/furniture/subCategory', this.type]);
  }
}