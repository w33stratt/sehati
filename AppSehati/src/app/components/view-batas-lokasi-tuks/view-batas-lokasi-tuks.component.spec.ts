import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewBatasLokasiTuksComponent } from './view-batas-lokasi-tuks.component';

describe('ViewLokasiKegiatanComponent', () => {
  let component: ViewBatasLokasiTuksComponent;
  let fixture: ComponentFixture<ViewBatasLokasiTuksComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewBatasLokasiTuksComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewBatasLokasiTuksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
