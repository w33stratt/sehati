import { Component, ElementRef, HostListener, Input, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  template: `
    <div class="scroll-container" #scrollContainer>
      <ng-content></ng-content>
      <nz-back-top [nzTarget]="scrollContainer"></nz-back-top>
    </div>
  `,
  styles: [`
    .scroll-container {
      height: 100%;
      overflow-y: auto;
      position: relative;
    }

    .back-to-top {
      position: fixed;
      bottom: 37px;
      right: 40px;
      transition: background-color 0.3s ease;
    }

    .back-to-top span {
      font-size: 20px;
    }

    .back-to-top:hover {
      background-color: #0056b3;
    }
  `]
})
export class BackToTopComponent {
}
