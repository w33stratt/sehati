import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthHelper } from '@app/core/helpers/auth';
import { validateAllFormFields } from '@app/core/helpers/form';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { AuthService } from '@app/core/services/auth.service';
import { EnvironmentService } from '@app/core/services/environment.service';
import { ReCaptchaV3Service } from 'ngx-captcha';
import { Subject, Subscription } from 'rxjs';
import { take } from 'rxjs/operators';

export interface LoginForm {
  userName: string;
  password: string;
}

@Component({
  selector: 'app-login',
  styleUrls: ['./login.component.less'],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  message: string;
  returnUrl: string;
  passwordVisible: boolean = false;

  loginForm: FormGroup;
  isSubmitting: boolean = false;

  reCaptchaClientKey: string;
  captchaSubscription: Subscription;
  resetCaptcha$: Subject<void>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private environmentService: EnvironmentService,
    private reCaptchaV3Service: ReCaptchaV3Service
  ) {
    this.loginForm = this.createLoginForm(this.formBuilder);
  }

  ngOnInit(): void {
    let env = this.environmentService.getEnvironment();
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'];
    this.reCaptchaClientKey = env['reCaptchaClientKey'];
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.loginForm.controls; }

  createLoginForm(formBuilder: FormBuilder): FormGroup {
    let form: FormGroup = formBuilder.group({
      userName: [null, Validators.required],
      password: [null, Validators.required],
      rememberMe: [false, Validators.required]
    });

    return form;
  }

  login(): void {
    validateAllFormFields(this.loginForm);
    if (this.loginForm.invalid)
      return;

    this.authService
      .login(this.loginForm.value, 'djpl')
      .subscribe({
        next: (res) => {
          this.authService
            .getCurrentUser()
            .pipe(take(1))
            .subscribe((user) => {
              let isAdmin = AuthHelper.isInRoles(user, [SehatiRole.Administrator]);
              let redirectUrl = this.returnUrl || (isAdmin ? '/admin' : '/opd');
              this.router.navigateByUrl(redirectUrl);
            });
        },
        error: (error) => {
          if (error.status === 401) {
            this.message = 'Username atau Kata Sandi salah.';
          } else if (error.error && error.error?.detail) {
            this.message = error.error?.detail;
          } else {
            this.message = 'Terjadi kesalahan pada login.';
          }
        }
      });
  }

  // loginWithCaptcha(): void {
  //   validateAllFormFields(this.loginForm);
  //   if (this.loginForm.invalid) {
  //     return;
  //   }

  //   let username = this.loginForm.value.userName;
  //   let password = this.loginForm.value.password;

  //   this.isSubmitting = true;
  //   this.reCaptchaV3Service.execute(
  //     this.reCaptchaClientKey,
  //     'login',
  //     (token) => {
  //       this.authService
  //         .loginWithCaptcha(username, password, token || '')
  //         .pipe(take(1))
  //         .subscribe(
  //           (result) => {
  //             this.authService
  //               .getCurrentUser()
  //               .pipe(take(1))
  //               .subscribe((user) => {
  //                 let isAdmin = AuthHelper.isInRoles(user, [
  //                   SidangRole.AdminSidang,
  //                 ]);
  //                 let redirectUrl = this.returnUrl || (isAdmin ? '/dashboard/sidang' : '/dashboard');
  //                 this.router.navigateByUrl(redirectUrl);
  //               });
  //           },
  //           (error) => {
  //             if (error.status === 401) {
  //               this.message = 'Username atau Kata Sandi salah.';
  //             } else if (error.error && error.error?.detail) {
  //               this.message = error.error?.detail;
  //             } else {
  //               this.message = 'Terjadi kesalahan pada login.';
  //             }

  //             this.isSubmitting = false;
  //           }
  //         );
  //     },
  //     {
  //       useGlobalDomain: false,
  //     }
  //   );
  // }
}
