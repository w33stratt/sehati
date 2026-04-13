import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewDataTeknisTuksComponent } from './view-data-teknis-tuks.component';

describe('ViewDataTeknisTuksComponent', () => {
  let component: ViewDataTeknisTuksComponent;
  let fixture: ComponentFixture<ViewDataTeknisTuksComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewDataTeknisTuksComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewDataTeknisTuksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
