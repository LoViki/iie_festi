import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { PaintingComponent } from './painting-component/painting-component';
import { AboutComponent } from './about-component/about-component';

export const routes: Routes = [
    { path: '', component: HomeComponent}, // ha nem írok semmit a 4200 után ...
    { path: 'home', component: HomeComponent},
    { path: 'painting', component: PaintingComponent},
    { path: 'about', component: AboutComponent},
];
