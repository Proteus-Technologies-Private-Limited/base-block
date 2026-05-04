import { NgModule } from '@angular/core';
import { BBConfirmDialogComponent } from './bb-confirm-dialog/bb-confirm-dialog.component'
import { BBConfirmBoxComponent } from './bb-confirm-box.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    MatButtonModule,
    MatDialogModule
  ],
  declarations: [ BBConfirmDialogComponent,BBConfirmBoxComponent],
  exports: [
    MatButtonModule, MatDialogModule,BBConfirmBoxComponent
  ],
  entryComponents: [BBConfirmBoxComponent,BBConfirmDialogComponent],
})
export class BBConfirmBoxModule { }