/*
* File: app.routes.ts
* Author: Lovas Viktor
* Copyright: 2026, Lovas Viktor
* Group: Szoft II-E
* Date: 2026-12-23
* Github: https://github.com/LoViki/iie_festi.git
* Licenc: MIT
*/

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
