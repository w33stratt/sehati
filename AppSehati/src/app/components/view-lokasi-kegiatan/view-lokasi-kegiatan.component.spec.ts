import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewLokasiKegiatanComponent } from './view-lokasi-kegiatan.component';

describe('ViewLokasiKegiatanComponent', () => {
  let component: ViewLokasiKegiatanComponent;
  let fixture: ComponentFixture<ViewLokasiKegiatanComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewLokasiKegiatanComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewLokasiKegiatanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
