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
