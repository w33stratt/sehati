import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewDataKBLITuksComponent } from './view-data-kbli-tuks.component';

describe('ViewDataKBLIComponent', () => {
  let component: ViewDataKBLITuksComponent;
  let fixture: ComponentFixture<ViewDataKBLITuksComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewDataKBLITuksComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewDataKBLITuksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
