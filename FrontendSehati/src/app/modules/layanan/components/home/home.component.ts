import { Component, OnDestroy, OnInit } from '@angular/core';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.less'
})
export class HomeComponent implements OnInit, OnDestroy {
  SehatiRole = SehatiRole;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
  }
}
