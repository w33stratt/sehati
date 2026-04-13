import { Component, Input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { TuksKbli } from '@app/core/models/gen/tuksKbli';

@Component({
  selector: 'app-view-data-kbli-tuks',
  templateUrl: './view-data-kbli-tuks.component.html',
  styleUrls: ['./view-data-kbli-tuks.component.scss'],
})
export class ViewDataKBLITuksComponent  implements OnInit {

   // Example Input property to pass data from the parent
   @Input() tuksKBLI: TuksKbli[];
   

  constructor() { }

  ngOnInit() {}

  // TrackBy function to return the unique id
  trackByTuksKbli(index: number, tuksKBLI: TuksKbli): number {
    return tuksKBLI.id; // Replace 'id' with the correct unique property in your data
  }

}
