
import { Location } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { validateAllFormFields } from '@app/core/helpers/form';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { UserDto } from '@app/core/models/gen/userDto';
import { SehatiUserService } from '@app/core/services/sehati/sehatiUser.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-user-form',
  styleUrls: ['./user-form.component.less'],
  templateUrl: './user-form.component.html'
})
export class UserFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  passwordVisible = false;
  password?: string;

  isSubmitting: boolean = false;
  userId: string;
  user: UserDto;
  userForm: FormGroup;

  roleClaimType: string = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';
  generalClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.Administrator, label: SehatiRole.Administrator },
    { type: this.roleClaimType, value: SehatiRole.AdministratorPortal, label: 'Administrator Portal' },
    { type: this.roleClaimType, value: SehatiRole.Company, label: 'Perusahaan' },
    { type: this.roleClaimType, value: SehatiRole.KabagHukumHubla, label: 'Kabag Hukum HUBLA' },
    { type: this.roleClaimType, value: SehatiRole.SesditHubla, label: 'Sesdit HUBLA' },
    { type: this.roleClaimType, value: SehatiRole.DirjenHubla, label: 'Dirjen HUBLA' },
    { type: this.roleClaimType, value: SehatiRole.PortAuthorityHead, label: 'Kepala KSOP' },
    { type: this.roleClaimType, value: SehatiRole.NavigationDistrictHead, label: 'Kepala DISNAV' },
  ];

  tersusClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.TersusKasi, label: 'Kasi' },
    { type: this.roleClaimType, value: SehatiRole.TersusKasubdit, label: 'Kasubdit' },
    { type: this.roleClaimType, value: SehatiRole.TersusDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.TersusPembangunanEvaluator, label: 'Evaluator Pembangunan' },
    { type: this.roleClaimType, value: SehatiRole.TersusPengembanganEvaluator, label: 'Evaluator Pengembangan' },
    { type: this.roleClaimType, value: SehatiRole.TersusPengoperasianEvaluator, label: 'Evaluator Pengoperasian' },
    { type: this.roleClaimType, value: SehatiRole.TersusPerpanjanganPengoperasianEvaluator, label: 'Evaluator Perpanjangan Pengoperasian' },
    { type: this.roleClaimType, value: SehatiRole.TersusPerpanjanganPembangunanEvaluator, label: 'Evaluator Perpanjangan Pembangunan' },
    { type: this.roleClaimType, value: SehatiRole.TersusPerpanjanganPengembanganEvaluator, label: 'Evaluator Perpanjangan Pengembangan' },
    { type: this.roleClaimType, value: SehatiRole.TersusPenyesuaianEvaluator, label: 'Evaluator Penyesuaian' },
  ];

  tuksClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.TuksKasi, label: 'Kasi' },
    { type: this.roleClaimType, value: SehatiRole.TuksKasubdit, label: 'Kasubdit' },
    { type: this.roleClaimType, value: SehatiRole.TuksDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.TuksPembangunanEvaluator, label: 'Evaluator Pembangunan' },
    { type: this.roleClaimType, value: SehatiRole.TuksPengembanganEvaluator, label: 'Evaluator Pengembangan' },
    { type: this.roleClaimType, value: SehatiRole.TuksPengoperasianEvaluator, label: 'Evaluator Pengoperasian' },
    { type: this.roleClaimType, value: SehatiRole.TuksPerpanjanganPengoperasianEvaluator, label: 'Evaluator Perpanjangan Pengoperasian' },
    { type: this.roleClaimType, value: SehatiRole.TuksPerpanjanganPembangunanEvaluator, label: 'Evaluator Perpanjangan Pembangunan' },
    { type: this.roleClaimType, value: SehatiRole.TuksPerpanjanganPengembanganEvaluator, label: 'Evaluator Perpanjangan Pengembangan' },
    { type: this.roleClaimType, value: SehatiRole.TuksPenyesuaianEvaluator, label: 'Evaluator Penyesuaian' },
  ];

  kerukKerjaClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.KerjaKerukCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.KerjaKerukDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.KerjaKerukEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.KerjaKerukKasubdit, label: 'Kasubdit' },
  ];

  kerukReklamasiClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.KerjaReklamasiCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.KerjaReklamasiDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.KerjaReklamasiEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.KerjaReklamasiKasubdit, label: 'Kasubdit' },
  ];

  kerukKerjaDanReklamasiClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.KerjaKerukReklamasiCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.KerjaKerukReklamasiDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.KerjaKerukReklamasiEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.KerjaKerukReklamasiKasubdit, label: 'Kasubdit' },
  ];

  kerukPerpanjanganKerjaClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaKerukCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaKerukDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaKerukEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaKerukKasubdit, label: 'Kasubdit' },
  ];

  kerukPerpanjanganReklamasiClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaReklamasiCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaReklamasiDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaReklamasiEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaReklamasiKasubdit, label: 'Kasubdit' },
  ];

  kerukPerpanjanganKerjaDanReklamasiClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaKerukReklamasiDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaKerukReklamasiEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.PerpanjanganKerjaKerukReklamasiKasubdit, label: 'Kasubdit' },
  ];

  pbaSalvageClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.SalvageCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.SalvageDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.SalvageEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.SalvageKasubdit, label: 'Kasubdit' },
  ];

  pbaMembangunClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.PembangunanInstalasiPerairanCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.PembangunanInstalasiPerairanDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.PembangunanInstalasiPerairanEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.PembangunanInstalasiPerairanKasubdit, label: 'Kasubdit' },
  ];

  pbaSuttClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.SuttCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.SuttDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.SuttEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.SuttKasubdit, label: 'Kasubdit' },
  ];

  pbaPemanfaatanClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.PemanfaatanInstalasiPerairanCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.PemanfaatanInstalasiPerairanDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.PemanfaatanInstalasiPerairanEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.PemanfaatanInstalasiPerairanKasubdit, label: 'Kasubdit' },
  ];

  pbaMembongkarClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.PembongkaranInstalasiPerairanCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.PembongkaranInstalasiPerairanDirektur, label: 'Direktur' },
    { type: this.roleClaimType, value: SehatiRole.PembongkaranInstalasiPerairanEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.PembongkaranInstalasiPerairanKasubdit, label: 'Kasubdit' },
  ];

  siukakClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.SiukakPtsa, label: 'PTSA' },
    { type: this.roleClaimType, value: SehatiRole.SiukakEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.SiukakKasi, label: 'Kasi' },
    { type: this.roleClaimType, value: SehatiRole.SiukakKasubdit, label: 'Kasubdit' },
    { type: this.roleClaimType, value: SehatiRole.SiukakDirektur, label: 'Direktur' },
  ]

  garisPantaiClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.PemanfaatanGarisPantaiEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.PemanfaatanGarisPantaiCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.PemanfaatanGarisPantaiKasubdit, label: 'Kasubdit' },
    { type: this.roleClaimType, value: SehatiRole.PemanfaatanGarisPantaiDirektur, label: 'Direktur' },
  ]

  rsoClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.RsoEvaluator, label: 'Evaluator' },
    { type: this.roleClaimType, value: SehatiRole.RsoCoordinator, label: 'Koordinator' },
    { type: this.roleClaimType, value: SehatiRole.RsoKasubdit, label: 'Kasubdit' },
    { type: this.roleClaimType, value: SehatiRole.RsoDirektur, label: 'Direktur' },
  ]

  eBlankoClaims: { [key: string]: string }[] = [
    { type: this.roleClaimType, value: SehatiRole.EblankoOperator, label: 'Operator' },
    { type: this.roleClaimType, value: SehatiRole.EblankoTreasurer, label: 'Bendahara' },
  ]

  selectedClaims: Array<{ label: string; value: string; checked?: boolean; }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private sharedService: SharedService,
    private userService: SehatiUserService,
    private notification: NzNotificationService,
    private location: Location
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Pengguna');
    this.userId = this.route.snapshot.params['userId'];
    this.userForm = this.createUserForm(this.formBuilder);

    this.userId && this.userService
      .getAsync(this.userId)
      .subscribe(user => {
        this.user = user;
        this.userForm.patchValue(user);
        this.userForm.get('userName').disable();
      });
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
  }

  get f() { return this.userForm.controls; }

  createUserForm(formBuilder: FormBuilder) {
    let form = formBuilder.group({
      id: [null, []],
      userName: [null, [Validators.required]],
      email: [null, [Validators.required]],
      phoneNumber: [null, []],
      claims: [[], []],
    });

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.userForm);
    if (this.userForm.invalid) { return; }

    this.isSubmitting = true;
    this.userService
      .createOrUpdateAsync(this.userForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Pengguna berhasil disimpan');
          this.userForm.get('id').patchValue(result);
          this.isSubmitting = false;
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  findClaimIndex(claim: { [key: string]: string }): number {
    let claims: { [key: string]: string }[] = this.userForm.get('claims').value;
    return claims.findIndex(e => e['type'] === claim['type'] && e['value'] === claim['value']);
  }

  onClaimChange(claim: { [key: string]: string }, isChecked: boolean): void {
    let claims: { [key: string]: string }[] = this.userForm.get('claims').value;
    let claimIndex = this.findClaimIndex(claim);

    if (isChecked && claimIndex === -1)
      claims.push({ type: claim['type'], value: claim['value'] });
    else if (!isChecked && claimIndex !== -1)
      claims.splice(claimIndex, 1);

    this.userForm.get('claims').setValue(claims);
  }

  back(): void {
    this.location.back();
  }
}
