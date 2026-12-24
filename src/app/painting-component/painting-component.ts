
/*
* File: painting-component.ts
* Author: Lovas Viktor
* Copyright: 2026, Lovas Viktor
* Group: Szoft II-E
* Date: 2026-12-23
* Github: https://github.com/LoViki/iie_festi.git
* Licenc: MIT
*/


import { Component, inject, signal } from '@angular/core';
import { PaintingService } from '../shared/painting-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-painting-component',
  styleUrl: './painting-component.css',
  templateUrl: './painting-component.html',
})
export class PaintingComponent {

  paintingService = inject(PaintingService);
  builder = inject(FormBuilder);

  paintingList = signal<any[]>([]);
  isModalVisible = false;

  paintingForm = this.builder.group({
    title: [''],
    artist: [''],
    creation_year: [''],
    medium: ['']
  });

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

  createPainting() {
    console.log(this.paintingForm.value);

    this.paintingService.create(this.paintingForm.value).subscribe({
      next: (res: any) => {
        console.log(res);
        this.hideModal();
        this.getPaintings();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }  

  showModal() {
    // console.log('Hozzáadás gomb megnyomva');
    this.isModalVisible = true;
    // console.log('isModalVisible:', this.isModalVisible);
  }

  hideModal() {
    this.isModalVisible = false;
    this.paintingForm.reset();
  }

}
