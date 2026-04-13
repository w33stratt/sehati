import { NgModule } from '@angular/core';
import { SharedModule } from "@app/shared";
import { DocumentRoutingModule } from './document.routing';
import { EsignDocumentListComponent } from './components/esign/esign-document-list.component';
import { EsignDocumentFormComponent } from './components/esign/esign-document-form.component';
import { EsignPassphraseComponent } from './components/esign-passphrase/esign-passphrase.component';

@NgModule({
  declarations: [  
    EsignDocumentListComponent,
    EsignDocumentFormComponent,
    EsignPassphraseComponent
  ],
  imports: [
    SharedModule,
    DocumentRoutingModule
  ],
  exports: [],
  providers: [
  ]
})
export class DocumentModule { }
