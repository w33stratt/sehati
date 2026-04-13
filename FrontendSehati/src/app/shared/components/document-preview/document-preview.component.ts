import { Component, Input, OnInit } from '@angular/core';
import { Query } from '@app/core/models/query';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-document-preview',
  templateUrl: './document-preview.component.html',
  styleUrls: ['./document-preview.component.less'],
})
export class DocumentPreviewComponent implements OnInit {
  @Input() download$: Observable<any>;

  blob: Blob;
  isLoading = true;

  onLoadSuccess() {
    this.isLoading = false;
  }

  onLoadError() {
    this.isLoading = false;
  }

  constructor() {}

  ngOnInit() {    
  }
}
