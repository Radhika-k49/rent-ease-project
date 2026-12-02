import { Routes } from '@angular/router';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { FurnitureComponent } from './furniture/furniture.component';
import { AppliancesComponent } from './appliances/appliances.component';
import { SignInComponent } from './sign-in/sign-in.compopnent';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { CartComponent } from './cart/cart.component';
import { SubCategoryComponent } from './sub-category/sub-category.component';
import { MyCartComponent } from './cart/my-cart/my-cart.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { PayComponent } from './pay/pay.component';

export const routes: Routes =
[
    {
        path:'',
        component: MainLayoutComponent,
    },
    {
        path:'furniture',
        component: FurnitureComponent,
    },
    {
        path:'appliances',
        component: AppliancesComponent,
    },
    {
        path:'sign-in',
        component: SignInComponent,
    },
    {
        path:'furniture/:prodId',
        component: ProductDetailComponent,
    },
    {
        path:'furniture/subCategory/:type',
        component:SubCategoryComponent,
    },
    {
        path:'appliance/:prodId',
        component: ProductDetailComponent,
    },
    {
        path:'cart/:prodId',
        component: CartComponent,
    },
    {
        path:'my-cart',
        component:MyCartComponent,
    },
    {
        path:'sign-up',
        component:SignUpComponent,
    },
    {
        path:'pay',
        component:PayComponent,
    },
    
   


];
