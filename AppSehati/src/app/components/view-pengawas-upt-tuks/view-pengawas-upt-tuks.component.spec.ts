import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewPengawasUPTTuksComponent } from './view-pengawas-upt-tuks.component';

describe('ViewPengawasUPTTuksComponent', () => {
  let component: ViewPengawasUPTTuksComponent;
  let fixture: ComponentFixture<ViewPengawasUPTTuksComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewPengawasUPTTuksComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewPengawasUPTTuksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
