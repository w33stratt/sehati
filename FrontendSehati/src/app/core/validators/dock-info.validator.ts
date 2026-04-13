import { AbstractControl, ValidatorFn, Validators } from "@angular/forms";
import { DockInfo } from "../models/gen/dockInfo";
import { DockInfoConfig, getDockInfoConfigs } from "@app/modules/shared-layanan/components/dock/dock-info-config";

export function dockInfoValidator(): ValidatorFn | any {
  return (control: AbstractControl) => {
    let configs = getDockInfoConfigs();
    let requiredConfigs: DockInfoConfig[] = configs.filter(config => config.required);
    let dockInfos = control.value as DockInfo[];
    let dockInfoKeys = dockInfos.map(info => info.key);
    let missingConfigs: DockInfoConfig[] = [];

    for (let i = 0; i < requiredConfigs.length; i++) {
      let requiredConfig =  requiredConfigs[i];
      let isExist = dockInfoKeys.includes(requiredConfig.key);
      !isExist && missingConfigs.push(requiredConfig);
    }

    return missingConfigs.length === 0 ? null : { missing: { configs: missingConfigs } };
  }
}