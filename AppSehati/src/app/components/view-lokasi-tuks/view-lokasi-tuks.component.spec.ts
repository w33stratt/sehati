import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewLokasiTuksComponent } from './view-lokasi-tuks.component';

describe('ViewLokasiTersusComponent', () => {
  let component: ViewLokasiTuksComponent;
  let fixture: ComponentFixture<ViewLokasiTuksComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewLokasiTuksComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewLokasiTuksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
