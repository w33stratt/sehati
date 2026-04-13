import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.less']
})
export class ContactUsComponent implements OnInit, OnDestroy {

  constructor(
    private sharedService: SharedService
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle("Kontak");
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
  }
}
