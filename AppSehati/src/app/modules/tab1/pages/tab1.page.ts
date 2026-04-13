import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Region } from '@app/core/models/gen/region';
import { AuthService } from '@app/core/services/auth.service';
import { RegionService } from '@app/core/services/sehati/region.service';
import { OAuthService } from 'angular-oauth2-oidc';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page {

  regions: Region[] = [];  
  sehatiAccessToken$: Observable<string>;
  djplAccessToken: string;

  constructor(
    private router: Router,
    private oauthService: OAuthService,
    private authService: AuthService,
    private regionService: RegionService
  ) {}

  ngOnInit() {
    this.fetchRegion();
    this.sehatiAccessToken$ = this.authService.getAccessToken();
    this.djplAccessToken = this.oauthService.getAccessToken();
  }

  goToDetailLayanan(){
    // this.router.navigate(['/layanan/detail-layanan']);
    this.router.navigate(['/tersus/pengembangan/permit/18/1']);
  }

  fetchRegion(): void {
    this.regionService.getAllAsync({ page: 1, perPage: 5}).subscribe(data => {
      this.regions = data;
    });
  }
}
