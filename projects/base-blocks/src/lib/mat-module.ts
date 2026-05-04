/**
 * @license
 * Copyright Google Inc. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.io/license
 */

 import {NgModule} from '@angular/core';
 import {CdkTableModule} from '@angular/cdk/table';
 
 import {OverlayModule} from '@angular/cdk/overlay';
 import {A11yModule} from '@angular/cdk/a11y';
 import {BidiModule} from '@angular/cdk/bidi';
 // import {ObserversModule} from '@angular/cdk/observers';
 import {PortalModule} from '@angular/cdk/portal';
 
 import {
     MatAutocompleteModule
 } from '@angular/material/autocomplete';
 import {
     MatButtonModule
 } from '@angular/material/button';
 import {
     MatButtonToggleModule
 } from '@angular/material/button-toggle';
 import {
     MatCardModule
 } from '@angular/material/card';
 import {
     MatCheckboxModule
 } from '@angular/material/checkbox';
 import {
     MatChipsModule
 } from '@angular/material/chips';
 import {
     MatDatepickerModule
 } from '@angular/material/datepicker';
 import {
     MatDialogModule
 } from '@angular/material/dialog';
 import {
     MatExpansionModule
 } from '@angular/material/expansion';
 import {
     MatGridListModule
 } from '@angular/material/grid-list';
 import {
     MatIconModule
 } from '@angular/material/icon';
 import {
     MatInputModule
 } from '@angular/material/input';
 import {
     MatListModule
 } from '@angular/material/list';
 import {
     MatMenuModule
 } from '@angular/material/menu';
 import {
     MatNativeDateModule, MatRippleModule
 } from '@angular/material/core';
 import {
     MatPaginatorModule
 } from '@angular/material/paginator';
 import {
     MatProgressBarModule
 } from '@angular/material/progress-bar';
 import {
     MatProgressSpinnerModule
 } from '@angular/material/progress-spinner';
 import {
     MatRadioModule
 } from '@angular/material/radio';
 import {
     MatSelectModule
 } from '@angular/material/select';
 import {
     MatSidenavModule
 } from '@angular/material/sidenav';
 import {
     MatSliderModule
 } from '@angular/material/slider';
 import {
     MatSlideToggleModule
 } from '@angular/material/slide-toggle';
 import {
     MatSnackBarModule
 } from '@angular/material/snack-bar';
 import {
     MatSortModule
 } from '@angular/material/sort';
 import {
     MatStepperModule
 } from '@angular/material/stepper';
 import {
     MatTableModule
 } from '@angular/material/table';
 import {
     MatTabsModule
 } from '@angular/material/tabs';
 import {
     MatToolbarModule
 } from '@angular/material/toolbar';
 import {
     MatTooltipModule
 } from '@angular/material/tooltip';
 import {
     MatFormFieldModule
 } from '@angular/material/form-field';
 import { TouchClickModule } from './touch-click/module';
 
 
 
 const MATERIAL_MODULES = [
 
  CdkTableModule,
  OverlayModule,
  PortalModule,
  BidiModule,
  A11yModule,
  MatAutocompleteModule,
  MatButtonModule,
  MatButtonToggleModule,
  MatCardModule,
  MatCheckboxModule,
  MatChipsModule,
  MatDatepickerModule,
  MatDialogModule,
  MatExpansionModule,
  MatGridListModule,
  MatIconModule,
  MatInputModule,
  MatListModule,
  MatMenuModule,
  MatNativeDateModule,
  MatPaginatorModule,
  MatProgressBarModule,
  MatProgressSpinnerModule,
  MatRadioModule,
  MatRippleModule,
  MatSelectModule,
  MatSidenavModule,
  MatSliderModule,
  MatSlideToggleModule,
  MatSnackBarModule,
  MatSortModule,
  MatStepperModule,
  MatTableModule,
  MatTabsModule,
  MatToolbarModule,
  MatTooltipModule,
  MatFormFieldModule,
  TouchClickModule
 ];
 
 /** @deprecated */
 @NgModule({
   imports: MATERIAL_MODULES,
   exports: MATERIAL_MODULES,
 })
 export class MaterialModule {}
 