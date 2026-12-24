
/*
* File: painting-service.spec.ts
* Author: Lovas Viktor
* Copyright: 2026, Lovas Viktor
* Group: Szoft II-E
* Date: 2026-12-23
* Github: https://github.com/LoViki/iie_festi.git
* Licenc: MIT
*/


import { TestBed } from '@angular/core/testing';
import { PaintingService  } from './painting-service';

describe('PaintingService', () => {
  let service: PaintingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaintingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
