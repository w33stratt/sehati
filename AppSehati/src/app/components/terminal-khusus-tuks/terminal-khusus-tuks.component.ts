import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { Tuks } from '@app/core/models/gen/tuks';

@Component({
  selector: 'app-terminal-khusus-tuks',
  templateUrl: './terminal-khusus-tuks.component.html',
  styleUrls: ['./terminal-khusus-tuks.component.scss'],
})
export class TerminalKhususTuksComponent implements OnInit, OnDestroy, OnChanges {
  @Input() tuks: Tuks;
  
  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {      
  }

  ngOnChanges(changes: SimpleChanges): void {
    
  }
}
