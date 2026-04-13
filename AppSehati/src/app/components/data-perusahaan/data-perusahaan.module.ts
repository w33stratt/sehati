import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DataPerusahaanComponent } from './data-perusahaan.component';

@NgModule({
  imports: [ CommonModule, FormsModule, IonicModule],
  declarations: [DataPerusahaanComponent],
  exports: [DataPerusahaanComponent]
})
export class DataPerusahaanComponentModule {}
