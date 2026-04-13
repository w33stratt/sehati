import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./modules/web/web.module').then((m) => m.WebModule),
  },
  {
    path: 'layanan',
    loadChildren: () => import('./modules/layanan/layanan.module').then((m) => m.LayananModule),
  },
  {
    path: 'admin',
    loadChildren: () => import('./modules/admin/admin.module').then((m) => m.AdminModule),
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./modules/dashboard/dashboard.module').then((m) => m.DashboardModule),
  },
  {
    path: 'payment',
    loadChildren: () => import('./modules/payment/payment.module').then((m) => m.PaymentModule),
  },
  {
    path: 'document',
    loadChildren: () => import('./modules/document/document.module').then((m) => m.DocumentModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      // TODO: THIS IS HACK FOR DASHBOARD!!!, we need to find a better way to handle this
      get scrollPositionRestoration() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('tab')) {
          return 'disabled' as const;
        }
        return 'enabled' as const;
      },
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule { }
