import { ApplicationRef, ComponentRef, createComponent, EnvironmentInjector, Injectable, Injector } from '@angular/core';
import { DjplPort } from '@app/core/models/gen/djplPort';
import { DjplSatuanKerja } from '@app/core/models/gen/djplSatuanKerja';
import { DjplSbnp } from '@app/core/models/gen/djplSbnp';
import { DjplVesselAis } from '@app/core/models/gen/djplVesselAis';
import { PortPopupComponent } from '../components/port/port-popup.component';
import { SbnpPopupComponent } from '../components/sbnp/sbnp-popup.component';
import { UptPopupComponent } from '../components/upt/upt-popup.component';
import { VesselPopupComponent } from '../components/vessel/vessel-popup.component';
import { DjplTersusTuks } from '@app/core/models/gen/djplTersusTuks';
import { TersusPopupComponent} from '../components/tersus-tuks/tersus-popup.component';
import { TuksPopupComponent } from '../components/tersus-tuks/tuks-popup.component';

@Injectable({ providedIn: 'root' })
export class PopupService {

  constructor(
    private injector: Injector,
    private environmentInjector: EnvironmentInjector,
    private applicationRef: ApplicationRef,
  ) { 
  }

  renderPopupPort(port: DjplPort): ComponentRef<PortPopupComponent> {
    let element = document.createElement('div');
    let component = createComponent(PortPopupComponent, {
      elementInjector: this.injector,
      environmentInjector: this.environmentInjector,
      hostElement: element,
    });    
    this.applicationRef.attachView(component.hostView);
    component.instance.portId = port.id;
    return component;
  }

  renderPopupTersus(tersus: DjplTersusTuks): ComponentRef<TersusPopupComponent> {
    let element = document.createElement('div');
    let component = createComponent(TersusPopupComponent, {
      elementInjector: this.injector,
      environmentInjector: this.environmentInjector,
      hostElement: element,
    });    
    this.applicationRef.attachView(component.hostView);
    component.instance.tersusId = tersus.id;
    return component;
  }

  renderPopupTuks(tuks: DjplTersusTuks): ComponentRef<TuksPopupComponent> {
    let element = document.createElement('div');
    let component = createComponent(TuksPopupComponent, {
      elementInjector: this.injector,
      environmentInjector: this.environmentInjector,
      hostElement: element,
    });    
    this.applicationRef.attachView(component.hostView);
     component.instance.tuksId = tuks.id;
    return component;
  }  

  renderPopupVessel(vesselAis: DjplVesselAis): ComponentRef<VesselPopupComponent> {
    let element = document.createElement('div');
    let component = createComponent(VesselPopupComponent, {
      elementInjector: this.injector,
      environmentInjector: this.environmentInjector,
      hostElement: element,
    });    
    this.applicationRef.attachView(component.hostView);
    component.instance.vesselName = vesselAis.vesselName;
    return component;
  }

  renderPopupUpt(upt: DjplSatuanKerja): ComponentRef<UptPopupComponent> {
    let element = document.createElement('div');
    let component = createComponent(UptPopupComponent, {
      elementInjector: this.injector,
      environmentInjector: this.environmentInjector,
      hostElement: element,
    });    
    this.applicationRef.attachView(component.hostView);
    component.instance.upt = upt;
    return component;
  }

  renderPopupSbnp(sbnp: DjplSbnp): ComponentRef<SbnpPopupComponent> {
    let element = document.createElement('div');
    let component = createComponent(SbnpPopupComponent, {
      elementInjector: this.injector,
      environmentInjector: this.environmentInjector,
      hostElement: element,
    });    
    this.applicationRef.attachView(component.hostView);
    component.instance.sbnp = sbnp;
    return component;
  }
}