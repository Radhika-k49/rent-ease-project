import { Injectable, InputSignal } from '@angular/core';
import { FurnitureProducts } from './furniture';
import { Product } from './Product.model';
import { ApplianceProducts } from '../appliances/appliances';

@Injectable({
  providedIn: 'root',
})
export class ProductService
{ 
      
      furniture:Product[] = FurnitureProducts;
      appliance:Product[] = ApplianceProducts;
      allproducts:Product[] = FurnitureProducts.concat(ApplianceProducts);
      products!:Product[];
      type!:string;
      getProducts(type:InputSignal<string|undefined>)
      {
         this.products = this.allproducts.filter((p)=>p.type===type());
         return this.products;
      }
    
       getType(search:string)
       {
        if( search === 'table')
         {
            this.type = 'Table';
         }
        else if( search === 'sofa')
        {
          this.type = 'Sofa';
        }
       else if( search === 'bed')
        {
          this.type = 'Bed';
        }
       else if( search === 'tv')
        {
          this.type = 'Tv';
        }
       else if( search === 'fridge')
        {
          this.type = 'Fridge';
        }
       else if( search === 'washing machine')
        {
          this.type = 'Washing Machine';
        }
       return this.type;
       }
}
