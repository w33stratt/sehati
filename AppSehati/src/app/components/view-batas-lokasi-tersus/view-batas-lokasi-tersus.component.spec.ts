import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewBatasLokasiTersusComponent } from './view-batas-lokasi-tersus.component';

describe('ViewLokasiKegiatanComponent', () => {
  let component: ViewBatasLokasiTersusComponent;
  let fixture: ComponentFixture<ViewBatasLokasiTersusComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewBatasLokasiTersusComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewBatasLokasiTersusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
