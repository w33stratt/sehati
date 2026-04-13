import { Component, OnInit } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { OAuthService } from 'angular-oauth2-oidc';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent implements OnInit {
  constructor(
    private oauthService: AuthService
  ) {}

  ngOnInit(): void {
    this.oauthService.init();
  }
}
