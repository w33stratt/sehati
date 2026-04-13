import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IconDefinition } from '@ant-design/icons-angular';
import * as AllIcons from '@ant-design/icons-angular/icons';
import { SwiperDirective } from '@app/shared/directives/swiper.directive';
import { SplitAndCapitalize } from '@app/shared/pipes/split-and-capitalize.pipe';
import { TimeIntervalPipe } from '@app/shared/pipes/time-interval.pipe';
import { NzAffixModule } from 'ng-zorro-antd/affix';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzAnchorModule } from 'ng-zorro-antd/anchor';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzBackTopModule } from 'ng-zorro-antd/back-top';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';
import { NzCommentModule } from 'ng-zorro-antd/comment';
import { NzNoAnimationModule } from 'ng-zorro-antd/core/no-animation';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzNotificationModule } from 'ng-zorro-antd/notification';
import { NzPageHeaderModule } from 'ng-zorro-antd/page-header';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzSegmentedModule } from 'ng-zorro-antd/segmented';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSkeletonModule } from 'ng-zorro-antd/skeleton';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzStepsModule } from 'ng-zorro-antd/steps';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzTimelineModule } from 'ng-zorro-antd/timeline';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzTypographyModule } from 'ng-zorro-antd/typography';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { NzTreeSelectModule } from 'ng-zorro-antd/tree-select';
import { NzSliderModule } from 'ng-zorro-antd/slider';
import { NgxCaptchaModule } from 'ngx-captcha';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { NgPipesModule } from 'ngx-pipes';
import { BackToTopComponent } from './components/back-to-top/back-to-top.component';
import { BasePageComponent } from './components/base-page/base-page.component';
import { DocumentPreviewComponent } from './components/document-preview/document-preview.component';
import { ErrorPageComponent } from './components/error-page/error-page.component';
import { MenuAdminPortalComponent } from './components/menu/admin-portal/menu-admin-portal.component';
import { MenuAdminComponent } from './components/menu/admin/menu-admin.component';
import { MenuDataComponent } from './components/menu/data/menu-data.component';
import { MenuSiukakComponent } from './components/menu/layanan/siukak/menu-siukak.component';
import { MenuPembangunanTersusComponent } from './components/menu/layanan/tersus/pembangunan/menu-pembangunan-tersus.component';
import { MenuPengembanganTersusComponent } from './components/menu/layanan/tersus/pengembangan/menu-pengembangan-tersus.component';
import { MenuPengoperasianTersusComponent } from './components/menu/layanan/tersus/pengoperasian/menu-pengoperasian-tersus.component';
import { MenuPenyesuaianTersusComponent } from './components/menu/layanan/tersus/penyesuaian/menu-penyesuaian-tersus.component';
import { MenuPerpanjanganPembangunanTersusComponent } from './components/menu/layanan/tersus/perpanjangan-pembangunan/menu-perpanjangan-pembangunan-tersus.component';
import { MenuPerpanjanganPengembanganTersusComponent } from './components/menu/layanan/tersus/perpanjangan-pengembangan/menu-perpanjangan-pengembangan-tersus.component';
import { MenuPerpanjanganPengoperasianTersusComponent } from './components/menu/layanan/tersus/perpanjangan-pengoperasian/menu-perpanjangan-pengoperasian-tersus.component';
import { MenuTersusTemporaryComponent } from './components/menu/layanan/tersus/temporary/menu-tersus-temporary.component';

import { MenuPembangunanTuksComponent } from './components/menu/layanan/tuks/pembangunan/menu-pembangunan-tuks.component';
import { MenuPengembanganTuksComponent } from './components/menu/layanan/tuks/pengembangan/menu-pengembangan-tuks.component';
import { MenuPengoperasianTuksComponent } from './components/menu/layanan/tuks/pengoperasian/menu-pengoperasian-tuks.component';
import { MenuPenyesuaianTuksComponent } from './components/menu/layanan/tuks/penyesuaian/menu-penyesuaian-tuks.component';
import { MenuPerpanjanganPembangunanTuksComponent } from './components/menu/layanan/tuks/perpanjangan-pembangunan/menu-perpanjangan-pembangunan-tuks.component';
import { MenuPerpanjanganPengembanganTuksComponent } from './components/menu/layanan/tuks/perpanjangan-pengembangan/menu-perpanjangan-pengembangan-tuks.component';
import { MenuPerpanjanganPengoperasianTuksComponent } from './components/menu/layanan/tuks/perpanjangan-pengoperasian/menu-perpanjangan-pengoperasian-tuks.component';
import { MenuTuksTemporaryComponent } from './components/menu/layanan/tuks/temporary/menu-tuks-temporary.component';

import { MenuPemanfaatanGarisPantaiComponent } from './components/menu/layanan/garis-pantai/menu-pemanfaatan-garis-pantai.component';
import { MenuKerukKerjaKerukComponent } from './components/menu/layanan/keruk/kerja-keruk/kerja-keruk.component';
import { MenuKerukKerjaReklamasiComponent } from './components/menu/layanan/keruk/kerja-reklamasi/kerja-reklamasi.component';
import { MenuKerukKerukDanReklamasiComponent } from './components/menu/layanan/keruk/keruk-dan-reklamasi/keruk-dan-reklamasi.component';
import { MenuPerpanjanganKerukKerjaKerukComponent } from './components/menu/layanan/keruk/perpanjangan-kerja-keruk/perpanjangan-kerja-keruk.component';
import { MenuKerukPerpanjanganKerjaReklamasiComponent } from './components/menu/layanan/keruk/perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi.component';
import { MenuKerukPerpanjanganKerukDanReklamasiComponent } from './components/menu/layanan/keruk/perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi.component';
import { MenuPBAPembongkaranInstalasiPerairanComponent } from './components/menu/layanan/pba/membongkar-instalasi-perairan/membongkar-instalasi-perairan.component';
import { MenuPBASalvageComponent } from './components/menu/layanan/pba/menu-salvage/menu-salvage.component';
import { MenuPBAPemanfaatanInstalasiPerairanComponent } from './components/menu/layanan/pba/pemanfaatan-instalasi-perairan/pemanfaatan-instalasi-perairan.component';
import { MenuPBAPembangunanInstalasiPerairanComponent } from './components/menu/layanan/pba/pembangunan-instalasi-perairan/pembangunan-instalasi-perairan.component';
import { MenuPBASuttComponent } from './components/menu/layanan/pba/sutt/sutt.component';
import { MenuRsoComponent } from './components/menu/layanan/rso/menu-rso.component';
import { SearchFilterComponent } from './components/search-filter/search-filter.component';
import { SubmitButtonComponent } from './components/submit-button/submit-button.component';
import { NsAutoHeightTableDirective } from './directives/auto-height-table.directive';
import { ExceptRoleDirective } from './directives/except-role.directive';
import { FallbackImageDirective } from './directives/fallback-image.directive';
import { HasClaimDirective } from './directives/has-claim.directive';
import { HasRoleDirective } from './directives/has-role.directive';
import { IsVisibleDirective } from './directives/is-visible.directive';
import { SmoothScrollDirective } from './directives/smooth-scroll.directive';
import { CamelCaseToTitlePipe } from './pipes/camel-case-to-title.pipe';
import { FetchRegionPipe } from './pipes/fetch-region.pipe';
import { FormatCoordinateDecimalPipe } from './pipes/format-coordinate-decimal.pipe';
import { FormatCoordinateDmsPipe } from './pipes/format-coordinate-dms.pipe';
import { FormatCurrencyPipe } from './pipes/format-currency.pipe';
import { FormatNumberPipe } from './pipes/format-number.pipe';
import { FormatTerbilangPipe } from './pipes/format-terbilang.pipe';
import { GetRegionNamePipe } from './pipes/get-region-name.pipe';
import { GetVideoThumbnailUrlPipe } from './pipes/get-video-embed-thumbnail.pipe';
import { GetVideoEmbedUrlPipe } from './pipes/get-video-embed-url.pipe';
import { HasFlagPipe } from './pipes/has-flag.pipe';
import { HtmlToStringPipe } from './pipes/html-to-string';
import { SafePipe } from './pipes/safe.pipe';
import { SecureImagePipe } from './pipes/secure-image.pipe';
import { TranslateLayananTypePipe } from './pipes/translate-layanan-type.pipe';
import { TranslateRequirementTypePipe } from './pipes/translate-requirement-type.pipe';
import { AppTruncatePipe } from './pipes/truncate.pipe';
import { MenuEblankoComponent } from './components/menu/layanan/eblanko/menu-eblanko.component';
import { FormatDateTimeLocalPipe } from './pipes/format-date-local.pipe';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';
import { LayananTaskColorTranslatePipe } from './pipes/layanan-task-color-translate.pipe';
import { CurrencyCodePipe } from './pipes/curreny-code.pipe';
import { BrowseTariffComponent } from './components/browse-tariff/browse-tariff.component';
import { SearchTariffComponent } from './components/search-tariff/search-tariff.component';
import { MenuPassengerVesselVoyageComponent } from './components/menu/layanan/passenger-vessel-voyage/menu-passenger-vessel-voyage.component';

const antDesignIcons = AllIcons as {
  [key: string]: IconDefinition;
};

const icons: IconDefinition[] = Object.keys(antDesignIcons).map(
  (key) => antDesignIcons[key]
);

@NgModule({
  imports: [
    // Angular Modules
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    NgOptimizedImage,
    DragDropModule,

    // Third Party Modules
    NgxCaptchaModule,
    NgPipesModule,
    NgxExtendedPdfViewerModule,

    // Ng-Zorro Modules
    NzLayoutModule,
    NzMenuModule,
    NzIconModule.forChild(icons),
    NzTableModule,
    NzSpaceModule,
    NzNotificationModule,
    NzDividerModule,
    NzFormModule,
    NzInputModule,
    NzCheckboxModule,
    NzRadioModule,
    NzButtonModule,
    NzSelectModule,
    NzToolTipModule,
    NzTypographyModule,
    NzSwitchModule,
    NzInputNumberModule,
    NzAlertModule,
    NzPageHeaderModule,
    NzDrawerModule,
    NzAvatarModule,
    NzCollapseModule,
    NzModalModule,
    NzCardModule,
    NzBadgeModule,
    NzTagModule,
    NzDatePickerModule,
    NzUploadModule,
    NzDescriptionsModule,
    NzDropDownModule,
    NzListModule,
    NzCommentModule,
    NzPopconfirmModule,
    NzSkeletonModule,
    NzTabsModule,
    NzSegmentedModule,
    NzEmptyModule,
    NzAnchorModule,
    NzFlexModule,
    NzAffixModule,
    NzBreadCrumbModule,
    NzStepsModule,
    NzResultModule,
    NzNoAnimationModule,
    NzSpinModule,
    NzBackTopModule,
    NzTimelineModule,
    NzProgressModule,
    NzTreeSelectModule,
    NzSliderModule,
  ],
  declarations: [
    // Directives
    HasClaimDirective,
    HasRoleDirective,
    ExceptRoleDirective,
    SmoothScrollDirective,
    IsVisibleDirective,
    FallbackImageDirective,
    SwiperDirective,
    NsAutoHeightTableDirective,

    // Pipes
    SafePipe,
    SecureImagePipe,
    FormatCurrencyPipe,
    GetVideoEmbedUrlPipe,
    GetVideoThumbnailUrlPipe,
    AppTruncatePipe,
    HtmlToStringPipe,
    SplitAndCapitalize,
    TimeIntervalPipe,
    FormatNumberPipe,
    FormatTerbilangPipe,
    FormatCoordinateDecimalPipe,
    FormatCoordinateDmsPipe,
    HasFlagPipe,
    GetRegionNamePipe,
    FetchRegionPipe,
    CamelCaseToTitlePipe,
    FormatDateTimeLocalPipe,
    CurrencyCodePipe,

    TranslateRequirementTypePipe,
    TranslateLayananTypePipe,
    LayananTaskColorTranslatePipe,

    // Components
    BasePageComponent,
    SearchFilterComponent,
    ErrorPageComponent,
    DocumentPreviewComponent,
    BackToTopComponent,
    SubmitButtonComponent,
    SearchTariffComponent,
    BrowseTariffComponent,
    UnauthorizedComponent,

    // Menu Components
    MenuAdminComponent,
    MenuAdminPortalComponent,

    MenuPembangunanTersusComponent,
    MenuPengoperasianTersusComponent,
    MenuPengembanganTersusComponent,
    MenuPenyesuaianTersusComponent,
    MenuPerpanjanganPengoperasianTersusComponent,
    MenuPerpanjanganPembangunanTersusComponent,
    MenuPerpanjanganPengembanganTersusComponent,
    MenuTersusTemporaryComponent,

    MenuPembangunanTuksComponent,
    MenuPengoperasianTuksComponent,
    MenuPengembanganTuksComponent,
    MenuPenyesuaianTuksComponent,
    MenuPerpanjanganPengoperasianTuksComponent,
    MenuPerpanjanganPembangunanTuksComponent,
    MenuPerpanjanganPengembanganTuksComponent,
    MenuTuksTemporaryComponent,

    MenuPBASalvageComponent,
    MenuPBAPembangunanInstalasiPerairanComponent,
    MenuPBASuttComponent,
    MenuPBAPemanfaatanInstalasiPerairanComponent,
    MenuPBAPembongkaranInstalasiPerairanComponent,
    MenuKerukKerjaKerukComponent,
    MenuPerpanjanganKerukKerjaKerukComponent,
    MenuKerukKerjaReklamasiComponent,
    MenuKerukKerukDanReklamasiComponent,
    MenuSiukakComponent,
    MenuPemanfaatanGarisPantaiComponent,
    MenuKerukPerpanjanganKerjaReklamasiComponent,
    MenuKerukPerpanjanganKerukDanReklamasiComponent,
    MenuRsoComponent,
    MenuEblankoComponent,
    MenuPassengerVesselVoyageComponent,

    MenuDataComponent,
  ],
  exports: [
    // Angular Modules
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    NgOptimizedImage,
    DragDropModule,

    // Third Party Modules
    NgxCaptchaModule,
    NgPipesModule,
    NgxExtendedPdfViewerModule,

    // Ng-Zorro Modules
    NzLayoutModule,
    NzMenuModule,
    NzIconModule,
    NzSpaceModule,
    NzTableModule,
    NzNotificationModule,
    NzDividerModule,
    NzFormModule,
    NzInputModule,
    NzCheckboxModule,
    NzRadioModule,
    NzButtonModule,
    NzSelectModule,
    NzToolTipModule,
    NzTypographyModule,
    NzSwitchModule,
    NzInputNumberModule,
    NzAlertModule,
    NzPageHeaderModule,
    NzDrawerModule,
    NzAvatarModule,
    NzCollapseModule,
    NzModalModule,
    NzCardModule,
    NzBadgeModule,
    NzTagModule,
    NzDatePickerModule,
    NzUploadModule,
    NzDescriptionsModule,
    NzDropDownModule,
    NzListModule,
    NzCommentModule,
    NzPopconfirmModule,
    NzSkeletonModule,
    NzTabsModule,
    NzSegmentedModule,
    NzEmptyModule,
    NzAnchorModule,
    NzFlexModule,
    NzAffixModule,
    NzBreadCrumbModule,
    NzStepsModule,
    NzResultModule,
    NzNoAnimationModule,
    NzSpinModule,
    NzBackTopModule,
    NzTimelineModule,
    NzProgressModule,
    NzTreeSelectModule,
    NzSliderModule,

    // Directives
    HasClaimDirective,
    HasRoleDirective,
    ExceptRoleDirective,
    SmoothScrollDirective,
    IsVisibleDirective,
    FallbackImageDirective,
    SwiperDirective,
    NsAutoHeightTableDirective,

    // Pipes
    SafePipe,
    SecureImagePipe,
    FormatCurrencyPipe,
    GetVideoEmbedUrlPipe,
    GetVideoThumbnailUrlPipe,
    AppTruncatePipe,
    HtmlToStringPipe,
    SplitAndCapitalize,
    TimeIntervalPipe,
    FormatNumberPipe,
    FormatTerbilangPipe,
    FormatCoordinateDecimalPipe,
    FormatCoordinateDmsPipe,
    HasFlagPipe,
    GetRegionNamePipe,
    FetchRegionPipe,
    CamelCaseToTitlePipe,
    FormatDateTimeLocalPipe,
    CurrencyCodePipe,

    TranslateRequirementTypePipe,
    TranslateLayananTypePipe,
    LayananTaskColorTranslatePipe,

    // Components
    BasePageComponent,
    SearchFilterComponent,
    ErrorPageComponent,
    DocumentPreviewComponent,
    BackToTopComponent,
    SubmitButtonComponent,
    SearchTariffComponent,
    BrowseTariffComponent,
    UnauthorizedComponent,

    // Menu 
    MenuPembangunanTersusComponent,
    MenuPengoperasianTersusComponent,
    MenuPengembanganTersusComponent,
    MenuPenyesuaianTersusComponent,
    MenuPerpanjanganPengoperasianTersusComponent,
    MenuPerpanjanganPembangunanTersusComponent,
    MenuPerpanjanganPengembanganTersusComponent,
    MenuTersusTemporaryComponent,

    MenuPembangunanTuksComponent,
    MenuPengoperasianTuksComponent,
    MenuPengembanganTuksComponent,
    MenuPenyesuaianTuksComponent,
    MenuPerpanjanganPengoperasianTuksComponent,
    MenuPerpanjanganPembangunanTuksComponent,
    MenuPerpanjanganPengembanganTuksComponent,
    MenuTuksTemporaryComponent,

    MenuPBASalvageComponent,
    MenuPBAPembangunanInstalasiPerairanComponent,
    MenuPBASuttComponent,
    MenuPBAPemanfaatanInstalasiPerairanComponent,
    MenuPBAPembongkaranInstalasiPerairanComponent,
    MenuKerukKerjaKerukComponent,
    MenuPerpanjanganKerukKerjaKerukComponent,
    MenuKerukKerjaReklamasiComponent,
    MenuKerukKerukDanReklamasiComponent,
    MenuSiukakComponent,
    MenuPemanfaatanGarisPantaiComponent,
    MenuKerukPerpanjanganKerjaReklamasiComponent,
    MenuKerukPerpanjanganKerukDanReklamasiComponent,
    MenuRsoComponent,
    MenuEblankoComponent,
    MenuPassengerVesselVoyageComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SharedModule { }
