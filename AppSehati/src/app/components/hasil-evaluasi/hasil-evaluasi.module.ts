import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HasilEvaluasiComponent } from './hasil-evaluasi.component';

@NgModule({
  imports: [ CommonModule, FormsModule, IonicModule],
  declarations: [HasilEvaluasiComponent],
  exports: [HasilEvaluasiComponent]
})
export class HasilEvaluasiComponentModule {}
