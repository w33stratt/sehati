import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [  
  { path: '', loadChildren: () => import('./modules/tasks/tasks.module').then(m => m.TasksPageModule) },
  { path: 'account', loadChildren: () => import('./modules/account/account.module').then(m => m.AccountModule) },
  {
    path: 'layanan', 
    loadChildren: () => import('./modules/layanan/layanan.module').then(m => m.LayananPageModule)
  },
  {
    path: 'pdf-viewer', 
    loadChildren: () => import('./modules/pdf-viewer/pdf-viewer.module').then(m => m.PdfViewerPageModule),
  },
  {
    path: 'tersus',
    loadChildren: () => import('./modules/tersus/tersus.module').then(m => m.TersusModule),
  },
  {
    path: 'tuks',
    loadChildren: () => import('./modules/tuks/tuks.module').then(m => m.TuksModule),
  },
  {
    path: 'garis-pantai',
    loadChildren: () => import('./modules/garis-pantai/garis-pantai.module').then(m => m.GarisPantaiModule),
  },
  {
    path: 'pba',
    loadChildren: () => import('./modules/pba/pba.module').then(m => m.PBAModule),
  },
  {
    path: 'rso',
    loadChildren: () => import('./modules/rso/rso.module').then(m => m.RsoModule),
  },
  {
    path: 'siukak',
    loadChildren: () => import('./modules/siukak/siukak.module').then(m => m.SiukakModule),
  },

];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
