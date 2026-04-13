// THANK YOU: https://github.com/1-2-3/zorro-sharper/blob/master/projects/zorro-sharper/src/lib/directives/ns-auto-height-table.directive.ts

import { AfterViewInit, ChangeDetectorRef, Directive, ElementRef, HostListener, Input, OnDestroy, OnInit, SimpleChange } from '@angular/core';
import { NzTableComponent } from 'ng-zorro-antd/table';
import { Subject, takeUntil } from 'rxjs';

@Directive({
  selector: '[nsAutoHeightTable]',
})
export class NsAutoHeightTableDirective implements OnInit, OnDestroy, AfterViewInit {
  destroyed$: Subject<void> = new Subject();

  @Input('nsAutoHeightTable') offset: any;

  constructor(private element: ElementRef, private table: NzTableComponent<any>, private cd: ChangeDetectorRef) {
    if (this.table && this.table.nzPageIndexChange) {
      this.table.nzPageIndexChange.pipe(takeUntil(this.destroyed$)).subscribe((index) => {
        const tableBody = this.element.nativeElement.querySelector('.ant-table-body');
        if (tableBody && tableBody.scrollTop) {
          tableBody.scrollTop = 0;
        }
      });
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.doAutoSize();
  }

  ngOnInit(): void { }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  ngAfterViewInit(): void {
    this.doAutoSize();
  }

  private doAutoSize(): void {
    setTimeout(() => {
      const offset = this.offset || 70;

      if (
        this.element &&
        this.element.nativeElement &&
        this.element.nativeElement.parentElement &&
        this.element.nativeElement.parentElement.offsetHeight
      ) {
        if (this.table && this.table.nzScroll && this.table.nzScroll.x) {
          const originNzScroll = this.table.nzScroll ? { ...this.table.nzScroll } : null;
          this.table.nzScroll = {
            y:
              (
                this.element.nativeElement.parentElement.offsetHeight -
                this.element.nativeElement.offsetTop -
                offset
              ).toString() + 'px',
            x: this.table.nzScroll.x,
          };
          this.table.ngOnChanges({
            nzScroll: new SimpleChange({ originNzScroll }, this.table.nzScroll, false),
          });
          this.cd.detectChanges();
        } else {
          const originNzScroll = this.table.nzScroll ? { ...this.table.nzScroll } : null;
          this.table.nzScroll = {
            ...{
              y:
                (
                  this.element.nativeElement.parentElement.offsetHeight -
                  this.element.nativeElement.offsetTop -
                  offset
                ).toString() + 'px',
            },
          };

          this.table.ngOnChanges({
            nzScroll: new SimpleChange({ originNzScroll }, this.table.nzScroll, false),
          });
          this.cd.detectChanges();
        }
      }
    }, 10);
  }
}