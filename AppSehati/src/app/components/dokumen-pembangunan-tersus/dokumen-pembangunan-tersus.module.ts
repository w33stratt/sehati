import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DokumenPembangunanTersusComponent } from './dokumen-pembangunan-tersus.component';

@NgModule({
  imports: [ CommonModule, FormsModule, IonicModule],
  declarations: [DokumenPembangunanTersusComponent],
  exports: [DokumenPembangunanTersusComponent]
})
export class DokumenPembangunanTersusComponentModule {}
