import { NzTableQueryParams } from "ng-zorro-antd/table";

export function getNzSortString(params: NzTableQueryParams): string {
  let sorts = params.sort
    .filter((e) => e.value !== null)
    .map((e) => (e.value === 'ascend' ? e.key : '-' + e.key));

  return sorts.join(',');
}