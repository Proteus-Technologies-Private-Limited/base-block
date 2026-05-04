import {NgModule} from '@angular/core';

import {TouchClick} from './touch-click'; 


@NgModule({
  declarations:[
    TouchClick
  ],
  exports: [
    TouchClick,
  ],
  entryComponents:[TouchClick]
})
export class TouchClickModule {}
