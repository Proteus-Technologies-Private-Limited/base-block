import { NgModule } from '@angular/core';
import { BBFeedsComponent } from './bb-feeds.component';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { MaterialModule} from '../mat-module';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    BBFeedsComponent
  ],
  imports: [
      BrowserModule,
      FormsModule,
      MaterialModule,
      HttpClientModule,
  ],
  bootstrap: [BBFeedsComponent],
  
  exports :[
      BBFeedsComponent,
    ],
})

export class BBFeedsModule { }
