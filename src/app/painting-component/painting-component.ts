import { Component, inject, signal } from '@angular/core';
import { PaintingService } from '../shared/painting-service';

@Component({
  imports: [],
  selector: 'app-painting-component',
  styleUrl: './painting-component.css',
  templateUrl: './painting-component.html',
})
export class PaintingComponent {
  paintingService = inject(PaintingService);
  paintingList = signal<any[]>([]);

  ngOnInit(){
    this.getPaintings();
  }
  getPaintings() {
    // throw new Error('Method not implemented.');
    this.paintingService.findAll().subscribe({
      next: (res: any) => {
        console.log(res.data);
        this.paintingList.set(res.data);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

}
