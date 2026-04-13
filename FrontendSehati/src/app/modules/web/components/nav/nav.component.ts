import { Location } from "@angular/common";
import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '@app/core/models/user';
import { AuthService } from '@app/core/services/auth.service';
import { EnvironmentService } from "@app/core/services/environment.service";
import { SharedService } from '@app/core/services/shared.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.less']
})
export class NavComponent implements OnInit {

  user$: Observable<User>;
  title$: Observable<string>;
  withBackButton$: Observable<boolean>;

  isNavbarVisible = false;
  isSidebarVisible = false;

  ckanUrl: string;

  constructor(    
    private router: Router,
    private location: Location,
    private authService: AuthService,
    private environmentService: EnvironmentService,  
    private sharedService: SharedService,
  ) { }

  open(): void {
    this.isSidebarVisible = !this.isSidebarVisible;
  }

  close(): void {
    this.isSidebarVisible = false
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(): void {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isNavbarVisible = scrollPosition > 0;
  }

  ngOnInit(): void {
    this.title$ = this.sharedService.getTitle();
    this.withBackButton$ = this.sharedService.getWithBackButton();

    this.user$ = this.authService.getCurrentUser();
    this.ckanUrl = this.environmentService.getCkanUrl();
  }

  login(): void {
    this.router.navigateByUrl('/layanan/home');
  }

  logout(): void {
    this.authService.logout(false);
  }

  back(): void {
    this.location.back();
  }
}
