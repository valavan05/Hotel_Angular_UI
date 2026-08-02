import { Routes } from "@angular/router";
import { authGurard } from "./guards/auth.guard";
 
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
 
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
 
  
  {
    path: 'masters',
    canActivate: [authGurard],
    children: [
      { path: 'hotel', loadComponent: () => import('./Components/hotel-list/hotel-list.component').then(m => m.HotelListComponent) }
    ]
  },
 
 /*{
    path: 'transactions',
    canActivate:[authGuard],
    children: [
      { path: 'indent', loadComponent: () => import('./Components/Item-list/item-list.component').then(m => m.ItemListComponent) },
      { path: 'po', loadComponent: () => import('./Components/Item-list/item-list.component').then(m => m.ItemListComponent) },
      { path: 'inward', loadComponent: () => import('./Components/Item-list/item-list.component').then(m => m.ItemListComponent) },
      { path: 'receipt', loadComponent: () => import('./Components/Item-list/item-list.component').then(m => m.ItemListComponent) }
    ]
  },*/
  {
    path: 'exit',
    canActivate:[authGurard],
    children:[
      { path:'logout', loadComponent:() => import('./pages/logout/logout.component').then(m=>m.LogoutComponent)}
    ]
  },
  { path: '**', redirectTo: 'home' }
];
 