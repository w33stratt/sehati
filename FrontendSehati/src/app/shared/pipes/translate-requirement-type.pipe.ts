import { Pipe, PipeTransform } from '@angular/core';
import { RequirementType } from "@app/core/models/gen/requirementType";

@Pipe({
  name: 'translateRequirementType',
  pure: true,
})
export class TranslateRequirementTypePipe implements PipeTransform {

  transform(item: RequirementType): string {
    let translate = '';

    switch (item) {
      case RequirementType.EBLANKO:
        translate = 'E-BLANKO';
        break;

      case RequirementType.KERUKREKLAMASI:
        translate = 'KERUK / REKLAMASI';
        break;

      case RequirementType.SALVAGE:
        translate = 'SALVAGE';
        break;

      case RequirementType.SIUPPAK:
        translate = 'SIUPPAK';
        break;

      case RequirementType.TUKS:
        translate = 'TUKS';
        break;
    }

    return translate;
  }

}
