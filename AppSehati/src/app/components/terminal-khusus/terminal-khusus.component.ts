import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';

@Component({
  selector: 'app-terminal-khusus',
  templateUrl: './terminal-khusus.component.html',
  styleUrls: ['./terminal-khusus.component.scss'],
})
export class TerminalKhususComponent implements OnInit, OnDestroy, OnChanges {
  @Input() tersus: Tersus;
  
  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {      
  }

  ngOnChanges(changes: SimpleChanges): void {
    
  }
}
