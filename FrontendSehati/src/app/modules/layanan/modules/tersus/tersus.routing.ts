import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeritaAcaraPembangunanTersusTask } from '@app/core/models/gen/beritaAcaraPembangunanTersusTask';
import { BeritaAcaraPengembanganTersusTask } from '@app/core/models/gen/beritaAcaraPengembanganTersusTask';
import { BeritaAcaraPengoperasianTersusTask } from '@app/core/models/gen/beritaAcaraPengoperasianTersusTask';
import { BeritaAcaraPenyesuaianTersusTask } from '@app/core/models/gen/beritaAcaraPenyesuaianTersusTask';
import { BeritaAcaraPerpanjanganPembangunanTersusTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusTask';
import { BeritaAcaraPerpanjanganPengembanganTersusTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusTask';
import { BeritaAcaraPerpanjanganPengoperasianTersusTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusTask';
import { PembangunanTersusTask } from '@app/core/models/gen/pembangunanTersusTask';
import { PengembanganTersusTask } from '@app/core/models/gen/pengembanganTersusTask';
import { PengoperasianTersusTask } from '@app/core/models/gen/pengoperasianTersusTask';
import { PenyesuaianTersusTask } from '@app/core/models/gen/penyesuaianTersusTask';
import { PerpanjanganPembangunanTersusTask } from '@app/core/models/gen/perpanjanganPembangunanTersusTask';
import { PerpanjanganPengembanganTersusTask } from '@app/core/models/gen/perpanjanganPengembanganTersusTask';
import { PerpanjanganPengoperasianTersusTask } from '@app/core/models/gen/perpanjanganPengoperasianTersusTask';
import { BeritaAcaraPembangunanTersusChecklistFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-checklist-form.component';
import { BeritaAcaraPembangunanTersusFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-form.component';
import { BeritaAcaraPembangunanTersusListComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-list.component';
import { BeritaAcaraPembangunanTersusTaskListComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-task-list.component';
import { PembangunanTersusChecklistFormComponent } from './pembangunan/permit/pembangunan-tersus-checklist-form.component';
import { PembangunanTersusFormComponent } from './pembangunan/permit/pembangunan-tersus-form.component';
import { PembangunanTersusListComponent } from './pembangunan/permit/pembangunan-tersus-list.component';
import { PembangunanTersusTaskListComponent } from './pembangunan/permit/pembangunan-tersus-task-list.component';
import { BeritaAcaraPengembanganTersusFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-form.component';
import { BeritaAcaraPengembanganTersusListComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-list.component';
import { BeritaAcaraPengembanganTersusTaskListComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-task-list.component';
import { PengembanganTersusChecklistFormComponent } from './pengembangan/permit/pengembangan-tersus-checklist-form.component';
import { PengembanganTersusFormComponent } from './pengembangan/permit/pengembangan-tersus-form.component';
import { PengembanganTersusListComponent } from './pengembangan/permit/pengembangan-tersus-list.component';
import { PengembanganTersusTaskListComponent } from './pengembangan/permit/pengembangan-tersus-task-list.component';
import { BeritaAcaraPengoperasianTersusFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-form.component';
import { BeritaAcaraPengoperasianTersusListComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-list.component';
import { BeritaAcaraPengoperasianTersusTaskListComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-task-list.component';
import { PengoperasianTersusChecklistFormComponent } from './pengoperasian/permit/pengoperasian-tersus-checklist-form.component';
import { PengoperasianTersusFormComponent } from './pengoperasian/permit/pengoperasian-tersus-form.component';
import { PengoperasianTersusListComponent } from './pengoperasian/permit/pengoperasian-tersus-list.component';
import { PengoperasianTersusTaskListComponent } from './pengoperasian/permit/pengoperasian-tersus-task-list.component';
import { BeritaAcaraPenyesuaianTersusFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-form.component';
import { BeritaAcaraPenyesuaianTersusListComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-list.component';
import { BeritaAcaraPenyesuaianTersusTaskListComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-task-list.component';
import { PemindahanTersusListComponent } from './penyesuaian/pemindahan-tersus/pemindahan-tersus-list.component';
import { PenyesuaianTersusChecklistFormComponent } from './penyesuaian/permit/penyesuaian-tersus-checklist-form.component';
import { PenyesuaianTersusFormComponent } from './penyesuaian/permit/penyesuaian-tersus-form.component';
import { PenyesuaianTersusListComponent } from './penyesuaian/permit/penyesuaian-tersus-list.component';
import { PenyesuaianTersusTaskListComponent } from './penyesuaian/permit/penyesuaian-tersus-task-list.component';
import { BeritaAcaraPerpanjanganPembangunanTersusFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-form.component';
import { BeritaAcaraPerpanjanganPembangunanTersusListComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-list.component';
import { BeritaAcaraPerpanjanganPembangunanTersusTaskListComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-task-list.component';
import { PerpanjanganPembangunanTersusChecklistFormComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-checklist-form.component';
import { PerpanjanganPembangunanTersusFormComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-form.component';
import { PerpanjanganPembangunanTersusListComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-list.component';
import { PerpanjanganPembangunanTersusTaskListComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-task-list.component';
import { BeritaAcaraPerpanjanganPengembanganTersusFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-form.component';
import { BeritaAcaraPerpanjanganPengembanganTersusListComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-list.component';
import { BeritaAcaraPerpanjanganPengembanganTersusTaskListComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-task-list.component';
import { PerpanjanganPengembanganTersusChecklistFormComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-checklist-form.component';
import { PerpanjanganPengembanganTersusFormComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-form.component';
import { PerpanjanganPengembanganTersusListComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-list.component';
import { PerpanjanganPengembanganTersusTaskListComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-task-list.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusListComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-list.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusTaskListComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-task-list.component';
import { PerpanjanganPengoperasianTersusChecklistFormComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-checklist-form.component';
import { PerpanjanganPengoperasianTersusFormComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-form.component';
import { PerpanjanganPengoperasianTersusListComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-list.component';
import { PerpanjanganPengoperasianTersusTaskListComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-task-list.component';
import { TersusTemporaryFormComponent } from './temporary/tersus-temporary-form.component';
import { TersusTemporaryListComponent } from './temporary/tersus-temporary-list.component';
import { BeritaAcaraPengembanganTersusChecklistFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-checklist-form.component';
import { BeritaAcaraPengoperasianTersusChecklistFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-checklist-form.component';
import { BeritaAcaraPenyesuaianTersusChecklistFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-checklist-form.component';
import { BeritaAcaraPerpanjanganPembangunanTersusChecklistFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-checklist-form.component';
import { BeritaAcaraPerpanjanganPengembanganTersusChecklistFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-checklist-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusChecklistFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-checklist-form.component';

export const routes: Routes = [
  {
    path: 'pembangunan', children: [
      {
        path: 'berita-acara', children: [
          { path: '', component: BeritaAcaraPembangunanTersusListComponent },
          { path: 'create', component: BeritaAcaraPembangunanTersusFormComponent },
          {
            path: 'assign-audit-date',
            data: { task: BeritaAcaraPembangunanTersusTask.AssignAuditDate },
            component: BeritaAcaraPembangunanTersusTaskListComponent
          },
          {
            path: 'port-authority-verification',
            data: { task: BeritaAcaraPembangunanTersusTask.PortAuthorityVerification },
            component: BeritaAcaraPembangunanTersusTaskListComponent
          },
          {
            path: 'navigation-district-verification',
            data: { task: BeritaAcaraPembangunanTersusTask.NavigationDistrictVerification },
            component: BeritaAcaraPembangunanTersusTaskListComponent
          },
          {
            path: 'port-authority-approval',
            data: { task: BeritaAcaraPembangunanTersusTask.PortAuthorityApproval },
            component: BeritaAcaraPembangunanTersusTaskListComponent
          },
          { path: ':baId', component: BeritaAcaraPembangunanTersusFormComponent },
          { path: ':baId/checklist', component: BeritaAcaraPembangunanTersusChecklistFormComponent },
        ]
      },
      {
        path: 'permit', children: [
          { path: '', component: PembangunanTersusListComponent },
          {
            path: 'evaluator-approval',
            children: [
              {
                path: '', data: { task: PembangunanTersusTask.EvaluatorApproval },
                component: PembangunanTersusTaskListComponent,
              },
            ]
          },
          {
            path: 'coordinator-approval',
            data: { task: PembangunanTersusTask.CoordinatorApproval },
            component: PembangunanTersusTaskListComponent
          },
          {
            path: 'kasubdit-approval',
            data: { task: PembangunanTersusTask.KasubditApproval },
            component: PembangunanTersusTaskListComponent
          },
          {
            path: 'direktur-approval',
            data: { task: PembangunanTersusTask.DirekturApproval },
            component: PembangunanTersusTaskListComponent
          },
          {
            path: 'kabag-hukum-approval',
            data: { task: PembangunanTersusTask.KabagHukumApproval },
            component: PembangunanTersusTaskListComponent
          },          
          {
            path: 'dirjen-approval',
            data: { task: PembangunanTersusTask.DirjenApproval },
            component: PembangunanTersusTaskListComponent
          },
          { path: ':permitId', component: PembangunanTersusFormComponent },
          { path: ':permitId/checklist', component: PembangunanTersusChecklistFormComponent },
        ]
      }
    ],
  },
  {
    path: 'pengembangan', children: [
      {
        path: 'berita-acara', children: [
          { path: '', component: BeritaAcaraPengembanganTersusListComponent },
          { path: 'create', component: BeritaAcaraPengembanganTersusFormComponent },
          {
            path: 'assign-audit-date',
            data: { task: BeritaAcaraPengembanganTersusTask.AssignAuditDate },
            component: BeritaAcaraPengembanganTersusTaskListComponent
          },
          {
            path: 'port-authority-verification',
            data: { task: BeritaAcaraPengembanganTersusTask.PortAuthorityVerification },
            component: BeritaAcaraPengembanganTersusTaskListComponent
          },
          {
            path: 'navigation-district-verification',
            data: { task: BeritaAcaraPengembanganTersusTask.NavigationDistrictVerification },
            component: BeritaAcaraPengembanganTersusTaskListComponent
          },
          {
            path: 'port-authority-approval',
            data: { task: BeritaAcaraPengembanganTersusTask.PortAuthorityApproval },
            component: BeritaAcaraPengembanganTersusTaskListComponent
          },
          { path: ':baId', component: BeritaAcaraPengembanganTersusFormComponent },
          { path: ':baId/checklist', component: BeritaAcaraPengembanganTersusChecklistFormComponent },
        ]
      },
      {
        path: 'permit', children: [
          { path: '', component: PengembanganTersusListComponent },
          {
            path: 'evaluator-approval',
            children: [
              {
                path: '', data: { task: PengembanganTersusTask.EvaluatorApproval },
                component: PengembanganTersusTaskListComponent,
              }
            ]
          },
          {
            path: 'coordinator-approval',
            data: { task: PengembanganTersusTask.CoordinatorApproval },
            component: PengembanganTersusTaskListComponent
          },
          {
            path: 'kasubdit-approval',
            data: { task: PengembanganTersusTask.KasubditApproval },
            component: PengembanganTersusTaskListComponent
          },
          {
            path: 'direktur-approval',
            data: { task: PengembanganTersusTask.DirekturApproval },
            component: PengembanganTersusTaskListComponent
          },
          {
            path: 'kabag-hukum-approval',
            data: { task: PengembanganTersusTask.KabagHukumApproval },
            component: PengembanganTersusTaskListComponent
          },          
          {
            path: 'dirjen-approval',
            data: { task: PengembanganTersusTask.DirjenApproval },
            component: PengembanganTersusTaskListComponent
          },
          { path: ':permitId', component: PengembanganTersusFormComponent },
          { path: ':permitId/checklist', component: PengembanganTersusChecklistFormComponent },
        ]
      }
    ],
  },
  {
    path: 'pengoperasian', children: [
      {
        path: 'berita-acara', children: [
          { path: '', component: BeritaAcaraPengoperasianTersusListComponent },
          { path: 'create', component: BeritaAcaraPengoperasianTersusFormComponent },
          {
            path: 'assign-audit-date',
            data: { task: BeritaAcaraPengoperasianTersusTask.AssignAuditDate },
            component: BeritaAcaraPengoperasianTersusTaskListComponent
          },
          {
            path: 'port-authority-verification',
            data: { task: BeritaAcaraPengoperasianTersusTask.PortAuthorityVerification },
            component: BeritaAcaraPengoperasianTersusTaskListComponent
          },
          {
            path: 'port-authority-approval',
            data: { task: BeritaAcaraPengoperasianTersusTask.PortAuthorityApproval },
            component: BeritaAcaraPengoperasianTersusTaskListComponent
          },
          { path: ':baId', component: BeritaAcaraPengoperasianTersusFormComponent },
          { path: ':baId/checklist', component: BeritaAcaraPengoperasianTersusChecklistFormComponent },
        ]
      },
      {
        path: 'permit', children: [
          { path: '', component: PengoperasianTersusListComponent },
          {
            path: 'evaluator-approval',
            children: [
              {
                path: '', data: { task: PengoperasianTersusTask.EvaluatorApproval },
                component: PengoperasianTersusTaskListComponent,
              }
            ]
          },
          {
            path: 'coordinator-approval',
            data: { task: PengoperasianTersusTask.CoordinatorApproval },
            component: PengoperasianTersusTaskListComponent
          },
          {
            path: 'kasubdit-approval',
            data: { task: PengoperasianTersusTask.KasubditApproval },
            component: PengoperasianTersusTaskListComponent
          },
          {
            path: 'kabag-hukum-approval',
            data: { task: PengoperasianTersusTask.KabagHukumApproval },
            component: PengoperasianTersusTaskListComponent
          },
          {
            path: 'direktur-approval',
            data: { task: PengoperasianTersusTask.DirekturApproval },
            component: PengoperasianTersusTaskListComponent
          },
          { path: ':permitId', component: PengoperasianTersusFormComponent },
          { path: ':permitId/checklist', component: PengoperasianTersusChecklistFormComponent },
        ]
      }
    ],
  },
  {
    path: 'perpanjangan', children: [
      {
        path: 'pengoperasian', children: [
          {
            path: 'berita-acara', children: [
              { path: '', component: BeritaAcaraPerpanjanganPengoperasianTersusListComponent },
              { path: 'create', component: BeritaAcaraPerpanjanganPengoperasianTersusFormComponent },
              {
                path: 'assign-audit-date',
                data: { task: BeritaAcaraPerpanjanganPengoperasianTersusTask.AssignAuditDate },
                component: BeritaAcaraPerpanjanganPengoperasianTersusTaskListComponent
              },
              {
                path: 'port-authority-verification',
                data: { task: BeritaAcaraPerpanjanganPengoperasianTersusTask.PortAuthorityVerification },
                component: BeritaAcaraPerpanjanganPengoperasianTersusTaskListComponent
              },
              {
                path: 'port-authority-approval',
                data: { task: BeritaAcaraPerpanjanganPengoperasianTersusTask.PortAuthorityApproval },
                component: BeritaAcaraPerpanjanganPengoperasianTersusTaskListComponent
              },
              { path: ':baId', component: BeritaAcaraPerpanjanganPengoperasianTersusFormComponent },
              { path: ':baId/checklist', component: BeritaAcaraPerpanjanganPengoperasianTersusChecklistFormComponent },
            ]
          },
          {
            path: 'permit', children: [
              { path: '', component: PerpanjanganPengoperasianTersusListComponent },
              {
                path: 'evaluator-approval',
                children: [
                  {
                    path: '', data: { task: PerpanjanganPengoperasianTersusTask.EvaluatorApproval },
                    component: PerpanjanganPengoperasianTersusTaskListComponent,
                  }
                ]
              },
              {
                path: 'coordinator-approval',
                data: { task: PerpanjanganPengoperasianTersusTask.CoordinatorApproval },
                component: PerpanjanganPengoperasianTersusTaskListComponent
              },
              {
                path: 'kasubdit-approval',
                data: { task: PerpanjanganPengoperasianTersusTask.KasubditApproval },
                component: PerpanjanganPengoperasianTersusTaskListComponent
              },
              {
                path: 'kabag-hukum-approval',
                data: { task: PerpanjanganPengoperasianTersusTask.KabagHukumApproval },
                component: PerpanjanganPengoperasianTersusTaskListComponent
              },             
              {
                path: 'direktur-approval',
                data: { task: PerpanjanganPengoperasianTersusTask.DirekturApproval },
                component: PerpanjanganPengoperasianTersusTaskListComponent
              },
              { path: ':permitId', component: PerpanjanganPengoperasianTersusFormComponent },
              { path: ':permitId/checklist', component: PerpanjanganPengoperasianTersusChecklistFormComponent },
            ]
          }
        ],
      },
      {
        path: 'pembangunan', children: [
          {
            path: 'berita-acara', children: [
              { path: '', component: BeritaAcaraPerpanjanganPembangunanTersusListComponent },
              { path: 'create', component: BeritaAcaraPerpanjanganPembangunanTersusFormComponent },
              {
                path: 'assign-audit-date',
                data: { task: BeritaAcaraPerpanjanganPembangunanTersusTask.AssignAuditDate },
                component: BeritaAcaraPerpanjanganPembangunanTersusTaskListComponent
              },
              {
                path: 'port-authority-verification',
                data: { task: BeritaAcaraPerpanjanganPembangunanTersusTask.PortAuthorityVerification },
                component: BeritaAcaraPerpanjanganPembangunanTersusTaskListComponent
              },
              {
                path: 'navigation-district-verification',
                data: { task: BeritaAcaraPerpanjanganPembangunanTersusTask.NavigationDistrictVerification },
                component: BeritaAcaraPerpanjanganPembangunanTersusTaskListComponent
              },
              {
                path: 'port-authority-approval',
                data: { task: BeritaAcaraPerpanjanganPembangunanTersusTask.PortAuthorityApproval },
                component: BeritaAcaraPerpanjanganPembangunanTersusTaskListComponent
              },
              { path: ':baId', component: BeritaAcaraPerpanjanganPembangunanTersusFormComponent },
              { path: ':baId/checklist', component: BeritaAcaraPerpanjanganPembangunanTersusChecklistFormComponent },
            ]
          },
          {
            path: 'permit', children: [
              { path: '', component: PerpanjanganPembangunanTersusListComponent },
              {
                path: 'evaluator-approval',
                children: [
                  {
                    path: '', data: { task: PerpanjanganPembangunanTersusTask.EvaluatorApproval },
                    component: PerpanjanganPembangunanTersusTaskListComponent,
                  }
                ]
              },
              {
                path: 'coordinator-approval',
                data: { task: PerpanjanganPembangunanTersusTask.CoordinatorApproval },
                component: PerpanjanganPembangunanTersusTaskListComponent
              },
              {
                path: 'kasubdit-approval',
                data: { task: PerpanjanganPembangunanTersusTask.KasubditApproval },
                component: PerpanjanganPembangunanTersusTaskListComponent
              },
              {
                path: 'direktur-approval',
                data: { task: PerpanjanganPembangunanTersusTask.DirekturApproval },
                component: PerpanjanganPembangunanTersusTaskListComponent
              },
              {
                path: 'kabag-hukum-approval',
                data: { task: PerpanjanganPembangunanTersusTask.KabagHukumApproval },
                component: PerpanjanganPembangunanTersusTaskListComponent
              },
              {
                path: 'dirjen-approval',
                data: { task: PerpanjanganPembangunanTersusTask.DirjenApproval },
                component: PerpanjanganPembangunanTersusTaskListComponent
              },
              { path: ':permitId', component: PerpanjanganPembangunanTersusFormComponent },
              { path: ':permitId/checklist', component: PerpanjanganPembangunanTersusChecklistFormComponent },
            ]
          }
        ],
      },
      {
        path: 'pengembangan', children: [
          {
            path: 'berita-acara', children: [
              { path: '', component: BeritaAcaraPerpanjanganPengembanganTersusListComponent },
              { path: 'create', component: BeritaAcaraPerpanjanganPengembanganTersusFormComponent },
              {
                path: 'assign-audit-date',
                data: { task: BeritaAcaraPerpanjanganPengembanganTersusTask.AssignAuditDate },
                component: BeritaAcaraPerpanjanganPengembanganTersusTaskListComponent
              },
              {
                path: 'port-authority-verification',
                data: { task: BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityVerification },
                component: BeritaAcaraPerpanjanganPengembanganTersusTaskListComponent
              },
              {
                path: 'navigation-district-verification',
                data: { task: BeritaAcaraPerpanjanganPengembanganTersusTask.NavigationDistrictVerification },
                component: BeritaAcaraPerpanjanganPengembanganTersusTaskListComponent
              },
              {
                path: 'port-authority-approval',
                data: { task: BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityApproval },
                component: BeritaAcaraPerpanjanganPengembanganTersusTaskListComponent
              },
              { path: ':baId', component: BeritaAcaraPerpanjanganPengembanganTersusFormComponent },
              { path: ':baId/checklist', component: BeritaAcaraPerpanjanganPengembanganTersusChecklistFormComponent },
            ]
          },
          {
            path: 'permit', children: [
              { path: '', component: PerpanjanganPengembanganTersusListComponent },
              {
                path: 'evaluator-approval',
                children: [
                  {
                    path: '', data: { task: PerpanjanganPengembanganTersusTask.EvaluatorApproval },
                    component: PerpanjanganPengembanganTersusTaskListComponent,
                  }
                ]
              },
              {
                path: 'coordinator-approval',
                data: { task: PerpanjanganPengembanganTersusTask.CoordinatorApproval },
                component: PerpanjanganPengembanganTersusTaskListComponent
              },
              {
                path: 'kasubdit-approval',
                data: { task: PerpanjanganPengembanganTersusTask.KasubditApproval },
                component: PerpanjanganPengembanganTersusTaskListComponent
              },
              {
                path: 'kabag-hukum-approval',
                data: { task: PerpanjanganPengembanganTersusTask.KabagHukumApproval },
                component: PerpanjanganPengembanganTersusTaskListComponent
              },             
              {
                path: 'direktur-approval',
                data: { task: PerpanjanganPengembanganTersusTask.DirekturApproval },
                component: PerpanjanganPengembanganTersusTaskListComponent
              },
              {
                path: 'dirjen-approval',
                data: { task: PerpanjanganPengembanganTersusTask.DirjenApproval },
                component: PerpanjanganPengembanganTersusTaskListComponent
              },
              { path: ':permitId', component: PerpanjanganPengembanganTersusFormComponent },
              { path: ':permitId/checklist', component: PerpanjanganPengembanganTersusChecklistFormComponent },
            ]
          }
        ],
      },
    ]
  },
  {
    path: 'penyesuaian', children: [
      {
        path: 'berita-acara', children: [
          { path: '', component: BeritaAcaraPenyesuaianTersusListComponent },
          { path: 'create', component: BeritaAcaraPenyesuaianTersusFormComponent },
          {
            path: 'assign-audit-date',
            data: { task: BeritaAcaraPenyesuaianTersusTask.AssignAuditDate },
            component: BeritaAcaraPenyesuaianTersusTaskListComponent
          },
          {
            path: 'port-authority-verification',
            data: { task: BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification },
            component: BeritaAcaraPenyesuaianTersusTaskListComponent
          },
          {
            path: 'navigation-district-verification',
            data: { task: BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification },
            component: BeritaAcaraPenyesuaianTersusTaskListComponent
          },
          {
            path: 'port-authority-approval',
            data: { task: BeritaAcaraPenyesuaianTersusTask.PortAuthorityApproval },
            component: BeritaAcaraPenyesuaianTersusTaskListComponent
          },
          { path: ':baId', component: BeritaAcaraPenyesuaianTersusFormComponent },
          { path: ':baId/checklist', component: BeritaAcaraPenyesuaianTersusChecklistFormComponent },
        ]
      },
      {
        path: 'permit', children: [
          { path: '', component: PenyesuaianTersusListComponent },
          {
            path: 'evaluator-approval',
            children: [
              {
                path: '', data: { task: PenyesuaianTersusTask.EvaluatorApproval },
                component: PenyesuaianTersusTaskListComponent,
              }
            ]
          },
          {
            path: 'coordinator-approval',
            data: { task: PenyesuaianTersusTask.CoordinatorApproval },
            component: PenyesuaianTersusTaskListComponent
          },
          {
            path: 'kasubdit-approval',
            data: { task: PenyesuaianTersusTask.KasubditApproval },
            component: PenyesuaianTersusTaskListComponent
          },
          {
            path: 'kabag-hukum-approval',
            data: { task: PenyesuaianTersusTask.KabagHukumApproval },
            component: PenyesuaianTersusTaskListComponent
          },          
          {
            path: 'direktur-approval',
            data: { task: PenyesuaianTersusTask.DirekturApproval },
            component: PenyesuaianTersusTaskListComponent
          },
          { path: ':permitId', component: PenyesuaianTersusFormComponent },
          { path: ':permitId/checklist', component: PenyesuaianTersusChecklistFormComponent },
        ]
      },
      {
        path: 'pemindahan', children: [
          { path: '', component: PemindahanTersusListComponent },
        ]
      },
    ],
  },
  {
    path: 'temporary', children: [
      { path: '', component: TersusTemporaryListComponent },
      { path: 'create', component: TersusTemporaryFormComponent },
      { path: ':tersusTemporaryId', component: TersusTemporaryFormComponent }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TersusRoutingModule { }
