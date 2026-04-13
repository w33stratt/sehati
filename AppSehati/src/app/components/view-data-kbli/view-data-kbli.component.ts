import { Component, Input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { TuksKbli } from '@app/core/models/gen/tuksKbli';

@Component({
  selector: 'app-view-data-kbli',
  templateUrl: './view-data-kbli.component.html',
  styleUrls: ['./view-data-kbli.component.scss'],
})
export class ViewDataKBLIComponent  implements OnInit {

   // Example Input property to pass data from the parent
   @Input() tersusKBLI: TersusKbli[];
   @Input() tuksKBLI: TuksKbli[];
   

  constructor() { }

  ngOnInit() {}

  // TrackBy function to return the unique id
  trackByTersusKbli(index: number, tersusKbli: TersusKbli): number {
    return tersusKbli.id; // Replace 'id' with the correct unique property in your data
  }

  // TrackBy function to return the unique id
  trackByTuksKbli(index: number, tuksKbli: TuksKbli): number {
    return tuksKbli.id; // Replace 'id' with the correct unique property in your data
  }

}
