
/*
* File: painting-service.ts
* Author: Lovas Viktor
* Copyright: 2026, Lovas Viktor
* Group: Szoft II-E
* Date: 2026-12-23
* Github: https://github.com/LoViki/iie_festi.git
* Licenc: MIT
*/

import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';

// @Service()
// export class Painting {}
@Injectable({
  providedIn: 'root'
})
export class PaintingService {

  http = inject(HttpClient);
  url = 'http://localhost:8000/api/paintings';

  findAll() {
    return this.http.get(this.url);
  }

  create(painting: any) {
    return this.http.post(this.url, painting);
  }
}

// import { Service } from '@angular/core';

// @Service()
// export class Painting {}
