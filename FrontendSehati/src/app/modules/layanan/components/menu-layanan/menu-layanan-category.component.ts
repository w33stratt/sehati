import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { LayananType } from "@app/core/models/gen/layananType";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { LayananCategory, LayananCategoryConfig, LayananCategoryConfigs, LayananTypeConfig, LayananTypeConfigs } from "@app/core/models/layanan.config";
import { AuthService } from "@app/core/services/auth.service";
import { SharedService } from "@app/core/services/shared.service";
import { debounceTime, Subject, takeUntil } from "rxjs";

@Component({
  selector: 'app-menu-layanan',
  templateUrl: './menu-layanan-category.component.html',
  styleUrls: ['./menu-layanan-category.component.less']
})
export class MenuLayananCategoryComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  filteredLayananCategoryConfigs = LayananCategoryConfigs;
  layananCategoryConfigs = LayananCategoryConfigs;
  layananTypeConfigs = LayananTypeConfigs;

  filterForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private sharedService: SharedService
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Layanan');
    this.filterForm = this.createFilterForm(this.formBuilder);
    this.setQueryParamsListener();

    this.authService.isUserInRoles([SehatiRole.Company, SehatiRole.Administrator]).subscribe((isCompanyOrAdmin) => {
      if (!isCompanyOrAdmin) {
        this.layananCategoryConfigs = this.layananCategoryConfigs.filter(e => e.category !== LayananCategory.LainLain);
        this.filteredLayananCategoryConfigs = this.filteredLayananCategoryConfigs.filter(e => e.category !== LayananCategory.LainLain);
      }
    });
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      category: [null, []],
      type: [null, []]
    });

    form.valueChanges
      .pipe(debounceTime(200), takeUntil(this.destroyed$))
      .subscribe(filter => {
        this.router.navigate([], { queryParams: { category: filter.category, type: filter.type }, queryParamsHandling: 'merge' })
      });

    return form;
  }

  filterCategory(category: string, type: LayananType): LayananCategoryConfig[] {
    let filteredLayananCategoryConfigs = JSON.parse(JSON.stringify(this.layananCategoryConfigs));

    if (category) {
      filteredLayananCategoryConfigs = filteredLayananCategoryConfigs.filter(e => e.category == category);
    }

    if (type !== null && type !== undefined) {
      let layananTypeConfig = this.layananTypeConfigs.find(e => e.value === type);
      if (!layananTypeConfig) {
        return [];
      }

      let layananCategoryConfig = filteredLayananCategoryConfigs.find(e => e.category == layananTypeConfig.category);
      if (!layananCategoryConfig) {
        return [];
      }

      layananCategoryConfig.layananTypeConfigs = [layananTypeConfig];
      filteredLayananCategoryConfigs = [layananCategoryConfig];
    }

    return filteredLayananCategoryConfigs;
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe(params => {
        let { category, type } = params;
        type = parseInt(type) || null;

        this.filterForm.patchValue({
          category: category,
          type: type
        }, { emitEvent: false });
        this.filteredLayananCategoryConfigs = this.filterCategory(category, type);
      });
  }
}
