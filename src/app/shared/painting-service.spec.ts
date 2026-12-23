import { TestBed } from '@angular/core/testing';
import { PaintingService  } from './painting-service';
// import { provideHttpClient } from '@angular/common/http';
// import { provideHttpClientTesting } from '@angular/common/http/testing';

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
