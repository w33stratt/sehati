import { NgModule } from '@angular/core';
import { PdfViewerModule } from 'ng2-pdf-viewer';

import { ViewPage } from './pages/view.page';
import { PdfViewerPageRoutingModule } from './pdf-viewer.routing';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  imports: [ PdfViewerModule, SharedModule, PdfViewerPageRoutingModule],
  declarations: [ViewPage],
  exports: [
  ],
  providers: [],
})
export class PdfViewerPageModule {}
