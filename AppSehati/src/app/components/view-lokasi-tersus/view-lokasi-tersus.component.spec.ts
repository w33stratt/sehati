import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewLokasiTersusComponent } from './view-lokasi-tersus.component';

describe('ViewLokasiTersusComponent', () => {
  let component: ViewLokasiTersusComponent;
  let fixture: ComponentFixture<ViewLokasiTersusComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewLokasiTersusComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewLokasiTersusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
