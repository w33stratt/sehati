import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { PemanfaatanGarisPantaiDetailsComponent } from './pemanfaatan-garis-pantai-details.component';

describe('PemanfaatanGarisPantaiDetailsComponent', () => {
  let component: PemanfaatanGarisPantaiDetailsComponent;
  let fixture: ComponentFixture<PemanfaatanGarisPantaiDetailsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PemanfaatanGarisPantaiDetailsComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(PemanfaatanGarisPantaiDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
