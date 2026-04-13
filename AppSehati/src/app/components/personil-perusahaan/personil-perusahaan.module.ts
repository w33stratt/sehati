import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PersonilPerusahaanComponent } from './personil-perusahaan.component';

@NgModule({
  imports: [ CommonModule, FormsModule, IonicModule],
  declarations: [PersonilPerusahaanComponent],
  exports: [PersonilPerusahaanComponent]
})
export class PersonilPerusahaanComponentModule {}
