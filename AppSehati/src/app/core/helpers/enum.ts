export class EnumHelper {
  static toArray(en: any): { key: string; value: any; }[] {
    let result: { key: string; value: any; }[] = [];
    for (let enumMember in en) {
      var isValueProperty = parseInt(enumMember, 10) >= 0
      if (isValueProperty) {
        result.push({
          key: enumMember,
          value: en[enumMember]
        });
      }
    }
    return result;
  }
}
