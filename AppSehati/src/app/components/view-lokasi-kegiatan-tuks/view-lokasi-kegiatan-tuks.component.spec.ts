import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewLokasiKegiatanTuksComponent } from './view-lokasi-kegiatan-tuks.component';

describe('ViewLokasiKegiatanTuksComponent', () => {
  let component: ViewLokasiKegiatanTuksComponent;
  let fixture: ComponentFixture<ViewLokasiKegiatanTuksComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewLokasiKegiatanTuksComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewLokasiKegiatanTuksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
