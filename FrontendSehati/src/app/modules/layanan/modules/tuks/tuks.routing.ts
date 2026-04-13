import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeritaAcaraPembangunanTuksTask } from '@app/core/models/gen/beritaAcaraPembangunanTuksTask';
import { BeritaAcaraPengembanganTuksTask } from '@app/core/models/gen/beritaAcaraPengembanganTuksTask';
import { BeritaAcaraPengoperasianTuksTask } from '@app/core/models/gen/beritaAcaraPengoperasianTuksTask';
import { BeritaAcaraPenyesuaianTuksTask } from '@app/core/models/gen/beritaAcaraPenyesuaianTuksTask';
import { BeritaAcaraPerpanjanganPembangunanTuksTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksTask';
import { BeritaAcaraPerpanjanganPengembanganTuksTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksTask';
import { BeritaAcaraPerpanjanganPengoperasianTuksTask } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksTask';
import { PembangunanTuksTask } from '@app/core/models/gen/pembangunanTuksTask';
import { PengembanganTuksTask } from '@app/core/models/gen/pengembanganTuksTask';
import { PengoperasianTuksTask } from '@app/core/models/gen/pengoperasianTuksTask';
import { PenyesuaianTuksTask } from '@app/core/models/gen/penyesuaianTuksTask';
import { PerpanjanganPembangunanTuksTask } from '@app/core/models/gen/perpanjanganPembangunanTuksTask';
import { PerpanjanganPengembanganTuksTask } from '@app/core/models/gen/perpanjanganPengembanganTuksTask';
import { PerpanjanganPengoperasianTuksTask } from '@app/core/models/gen/perpanjanganPengoperasianTuksTask';
import { BeritaAcaraPembangunanTuksFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-form.component';
import { BeritaAcaraPembangunanTuksListComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-list.component';
import { BeritaAcaraPembangunanTuksTaskListComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-task-list.component';
import { PembangunanTuksChecklistFormComponent } from './pembangunan/permit/pembangunan-tuks-checklist-form.component';
import { PembangunanTuksFormComponent } from './pembangunan/permit/pembangunan-tuks-form.component';
import { PembangunanTuksListComponent } from './pembangunan/permit/pembangunan-tuks-list.component';
import { PembangunanTuksTaskListComponent } from './pembangunan/permit/pembangunan-tuks-task-list.component';
import { BeritaAcaraPengembanganTuksFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-form.component';
import { BeritaAcaraPengembanganTuksListComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-list.component';
import { BeritaAcaraPengembanganTuksTaskListComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-task-list.component';
import { PengembanganTuksChecklistFormComponent } from './pengembangan/permit/pengembangan-tuks-checklist-form.component';
import { PengembanganTuksFormComponent } from './pengembangan/permit/pengembangan-tuks-form.component';
import { PengembanganTuksListComponent } from './pengembangan/permit/pengembangan-tuks-list.component';
import { PengembanganTuksTaskListComponent } from './pengembangan/permit/pengembangan-tuks-task-list.component';
import { BeritaAcaraPengoperasianTuksFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-form.component';
import { BeritaAcaraPengoperasianTuksListComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-list.component';
import { BeritaAcaraPengoperasianTuksTaskListComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-task-list.component';
import { PengoperasianTuksChecklistFormComponent } from './pengoperasian/permit/pengoperasian-tuks-checklist-form.component';
import { PengoperasianTuksFormComponent } from './pengoperasian/permit/pengoperasian-tuks-form.component';
import { PengoperasianTuksListComponent } from './pengoperasian/permit/pengoperasian-tuks-list.component';
import { PengoperasianTuksTaskListComponent } from './pengoperasian/permit/pengoperasian-tuks-task-list.component';
import { BeritaAcaraPenyesuaianTuksFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-form.component';
import { BeritaAcaraPenyesuaianTuksListComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-list.component';
import { BeritaAcaraPenyesuaianTuksTaskListComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-task-list.component';
import { PemindahanTuksListComponent } from './penyesuaian/pemindahan-tuks/pemindahan-tuks-list.component';
import { PenyesuaianTuksChecklistFormComponent } from './penyesuaian/permit/penyesuaian-tuks-checklist-form.component';
import { PenyesuaianTuksFormComponent } from './penyesuaian/permit/penyesuaian-tuks-form.component';
import { PenyesuaianTuksListComponent } from './penyesuaian/permit/penyesuaian-tuks-list.component';
import { PenyesuaianTuksTaskListComponent } from './penyesuaian/permit/penyesuaian-tuks-task-list.component';
import { BeritaAcaraPerpanjanganPembangunanTuksFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-form.component';
import { BeritaAcaraPerpanjanganPembangunanTuksListComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-list.component';
import { BeritaAcaraPerpanjanganPembangunanTuksTaskListComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-task-list.component';
import { PerpanjanganPembangunanTuksChecklistFormComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-checklist-form.component';
import { PerpanjanganPembangunanTuksFormComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-form.component';
import { PerpanjanganPembangunanTuksListComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-list.component';
import { PerpanjanganPembangunanTuksTaskListComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-task-list.component';
import { BeritaAcaraPerpanjanganPengembanganTuksFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-form.component';
import { BeritaAcaraPerpanjanganPengembanganTuksListComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-list.component';
import { BeritaAcaraPerpanjanganPengembanganTuksTaskListComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-task-list.component';
import { PerpanjanganPengembanganTuksChecklistFormComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-checklist-form.component';
import { PerpanjanganPengembanganTuksFormComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-form.component';
import { PerpanjanganPengembanganTuksListComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-list.component';
import { PerpanjanganPengembanganTuksTaskListComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-task-list.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksListComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-list.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksTaskListComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-task-list.component';
import { PerpanjanganPengoperasianTuksChecklistFormComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-checklist-form.component';
import { PerpanjanganPengoperasianTuksFormComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-form.component';
import { PerpanjanganPengoperasianTuksListComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-list.component';
import { PerpanjanganPengoperasianTuksTaskListComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-task-list.component';
import { TuksTemporaryFormComponent } from './temporary/tuks-temporary-form.component';
import { TuksTemporaryListComponent } from './temporary/tuks-temporary-list.component';
import { BeritaAcaraPembangunanTuksChecklistFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-checklist-form.component';
import { BeritaAcaraPengembanganTuksChecklistFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-checklist-form.component';
import { BeritaAcaraPengoperasianTuksChecklistFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-checklist-form.component';
import { BeritaAcaraPenyesuaianTuksChecklistFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-checklist-form.component';
import { BeritaAcaraPerpanjanganPembangunanTuksChecklistFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-checklist-form.component';
import { BeritaAcaraPerpanjanganPengembanganTuksChecklistFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-checklist-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksChecklistFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-checklist-form.component';
export const routes: Routes = [
  {
    path: 'pembangunan', children: [
      {
        path: 'berita-acara', children: [
          { path: '', component: BeritaAcaraPembangunanTuksListComponent },
          { path: 'create', component: BeritaAcaraPembangunanTuksFormComponent },
          {
            path: 'assign-audit-date',
            data: { task: BeritaAcaraPembangunanTuksTask.AssignAuditDate },
            component: BeritaAcaraPembangunanTuksTaskListComponent
          },
          {
            path: 'port-authority-verification',
            data: { task: BeritaAcaraPembangunanTuksTask.PortAuthorityVerification },
            component: BeritaAcaraPembangunanTuksTaskListComponent
          },
          {
            path: 'navigation-district-verification',
            data: { task: BeritaAcaraPembangunanTuksTask.NavigationDistrictVerification },
            component: BeritaAcaraPembangunanTuksTaskListComponent
          },
          {
            path: 'port-authority-approval',
            data: { task: BeritaAcaraPembangunanTuksTask.PortAuthorityApproval },
            component: BeritaAcaraPembangunanTuksTaskListComponent
          },
          { path: ':baId', component: BeritaAcaraPembangunanTuksFormComponent },
          { path: ':baId/checklist', component: BeritaAcaraPembangunanTuksChecklistFormComponent },
        ]
      },
      {
        path: 'permit', children: [
          { path: '', component: PembangunanTuksListComponent },
          {
            path: 'evaluator-approval',
            children: [
              {
                path: '', data: { task: PembangunanTuksTask.EvaluatorApproval },
                component: PembangunanTuksTaskListComponent,
              },
            ]
          },
          {
            path: 'coordinator-approval',
            data: { task: PembangunanTuksTask.CoordinatorApproval },
            component: PembangunanTuksTaskListComponent
          },
          {
            path: 'kasubdit-approval',
            data: { task: PembangunanTuksTask.KasubditApproval },
            component: PembangunanTuksTaskListComponent
          },
          {
            path: 'direktur-approval',
            data: { task: PembangunanTuksTask.DirekturApproval },
            component: PembangunanTuksTaskListComponent
          },
          {
            path: 'kabag-hukum-approval',
            data: { task: PembangunanTuksTask.KabagHukumApproval },
            component: PembangunanTuksTaskListComponent
          },          
          {
            path: 'dirjen-approval',
            data: { task: PembangunanTuksTask.DirjenApproval },
            component: PembangunanTuksTaskListComponent
          },
          { path: ':permitId', component: PembangunanTuksFormComponent },
          { path: ':permitId/checklist', component: PembangunanTuksChecklistFormComponent },
        ]
      }
    ],
  },
  {
    path: 'pengembangan', children: [
      {
        path: 'berita-acara', children: [
          { path: '', component: BeritaAcaraPengembanganTuksListComponent },
          { path: 'create', component: BeritaAcaraPengembanganTuksFormComponent },
          {
            path: 'assign-audit-date',
            data: { task: BeritaAcaraPengembanganTuksTask.AssignAuditDate },
            component: BeritaAcaraPengembanganTuksTaskListComponent
          },
          {
            path: 'port-authority-verification',
            data: { task: BeritaAcaraPengembanganTuksTask.PortAuthorityVerification },
            component: BeritaAcaraPengembanganTuksTaskListComponent
          },
          {
            path: 'navigation-district-verification',
            data: { task: BeritaAcaraPengembanganTuksTask.NavigationDistrictVerification },
            component: BeritaAcaraPengembanganTuksTaskListComponent
          },
          {
            path: 'port-authority-approval',
            data: { task: BeritaAcaraPengembanganTuksTask.PortAuthorityApproval },
            component: BeritaAcaraPengembanganTuksTaskListComponent
          },
          { path: ':baId', component: BeritaAcaraPengembanganTuksFormComponent },
          { path: ':baId/checklist', component: BeritaAcaraPengembanganTuksChecklistFormComponent },
        ]
      },
      {
        path: 'permit', children: [
          { path: '', component: PengembanganTuksListComponent },
          {
            path: 'evaluator-approval',
            children: [
              {
                path: '', data: { task: PengembanganTuksTask.EvaluatorApproval },
                component: PengembanganTuksTaskListComponent,
              }
            ]
          },
          {
            path: 'coordinator-approval',
            data: { task: PengembanganTuksTask.CoordinatorApproval },
            component: PengembanganTuksTaskListComponent
          },
          {
            path: 'kasubdit-approval',
            data: { task: PengembanganTuksTask.KasubditApproval },
            component: PengembanganTuksTaskListComponent
          },
          {
            path: 'direktur-approval',
            data: { task: PengembanganTuksTask.DirekturApproval },
            component: PengembanganTuksTaskListComponent
          },
          {
            path: 'kabag-hukum-approval',
            data: { task: PengembanganTuksTask.KabagHukumApproval },
            component: PengembanganTuksTaskListComponent
          },          
          {
            path: 'dirjen-approval',
            data: { task: PengembanganTuksTask.DirjenApproval },
            component: PengembanganTuksTaskListComponent
          },
          { path: ':permitId', component: PengembanganTuksFormComponent },
          { path: ':permitId/checklist', component: PengembanganTuksChecklistFormComponent },
        ]
      }
    ],
  },
  {
    path: 'pengoperasian', children: [
      {
        path: 'berita-acara', children: [
          { path: '', component: BeritaAcaraPengoperasianTuksListComponent },
          { path: 'create', component: BeritaAcaraPengoperasianTuksFormComponent },
          {
            path: 'assign-audit-date',
            data: { task: BeritaAcaraPengoperasianTuksTask.AssignAuditDate },
            component: BeritaAcaraPengoperasianTuksTaskListComponent
          },
          {
            path: 'port-authority-verification',
            data: { task: BeritaAcaraPengoperasianTuksTask.PortAuthorityVerification },
            component: BeritaAcaraPengoperasianTuksTaskListComponent
          },
          {
            path: 'port-authority-approval',
            data: { task: BeritaAcaraPengoperasianTuksTask.PortAuthorityApproval },
            component: BeritaAcaraPengoperasianTuksTaskListComponent
          },
          { path: ':baId', component: BeritaAcaraPengoperasianTuksFormComponent },
          { path: ':baId/checklist', component: BeritaAcaraPengoperasianTuksChecklistFormComponent },
        ]
      },
      {
        path: 'permit', children: [
          { path: '', component: PengoperasianTuksListComponent },
          {
            path: 'evaluator-approval',
            children: [
              {
                path: '', data: { task: PengoperasianTuksTask.EvaluatorApproval },
                component: PengoperasianTuksTaskListComponent,
              }
            ]
          },
          {
            path: 'coordinator-approval',
            data: { task: PengoperasianTuksTask.CoordinatorApproval },
            component: PengoperasianTuksTaskListComponent
          },
          {
            path: 'kasubdit-approval',
            data: { task: PengoperasianTuksTask.KasubditApproval },
            component: PengoperasianTuksTaskListComponent
          },
          {
            path: 'kabag-hukum-approval',
            data: { task: PengoperasianTuksTask.KabagHukumApproval },
            component: PengoperasianTuksTaskListComponent
          },
          {
            path: 'direktur-approval',
            data: { task: PengoperasianTuksTask.DirekturApproval },
            component: PengoperasianTuksTaskListComponent
          },
          { path: ':permitId', component: PengoperasianTuksFormComponent },
          { path: ':permitId/checklist', component: PengoperasianTuksChecklistFormComponent },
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
              { path: '', component: BeritaAcaraPerpanjanganPengoperasianTuksListComponent },
              { path: 'create', component: BeritaAcaraPerpanjanganPengoperasianTuksFormComponent },
              {
                path: 'assign-audit-date',
                data: { task: BeritaAcaraPerpanjanganPengoperasianTuksTask.AssignAuditDate },
                component: BeritaAcaraPerpanjanganPengoperasianTuksTaskListComponent
              },
              {
                path: 'port-authority-verification',
                data: { task: BeritaAcaraPerpanjanganPengoperasianTuksTask.PortAuthorityVerification },
                component: BeritaAcaraPerpanjanganPengoperasianTuksTaskListComponent
              },
              {
                path: 'port-authority-approval',
                data: { task: BeritaAcaraPerpanjanganPengoperasianTuksTask.PortAuthorityApproval },
                component: BeritaAcaraPerpanjanganPengoperasianTuksTaskListComponent
              },
              { path: ':baId', component: BeritaAcaraPerpanjanganPengoperasianTuksFormComponent },
              { path: ':baId/checklist', component: BeritaAcaraPerpanjanganPengoperasianTuksChecklistFormComponent },
            ]
          },
          {
            path: 'permit', children: [
              { path: '', component: PerpanjanganPengoperasianTuksListComponent },
              {
                path: 'evaluator-approval',
                children: [
                  {
                    path: '', data: { task: PerpanjanganPengoperasianTuksTask.EvaluatorApproval },
                    component: PerpanjanganPengoperasianTuksTaskListComponent,
                  }
                ]
              },
              {
                path: 'coordinator-approval',
                data: { task: PerpanjanganPengoperasianTuksTask.CoordinatorApproval },
                component: PerpanjanganPengoperasianTuksTaskListComponent
              },
              {
                path: 'kasubdit-approval',
                data: { task: PerpanjanganPengoperasianTuksTask.KasubditApproval },
                component: PerpanjanganPengoperasianTuksTaskListComponent
              },
              {
                path: 'kabag-hukum-approval',
                data: { task: PerpanjanganPengoperasianTuksTask.KabagHukumApproval },
                component: PerpanjanganPengoperasianTuksTaskListComponent
              },             
              {
                path: 'direktur-approval',
                data: { task: PerpanjanganPengoperasianTuksTask.DirekturApproval },
                component: PerpanjanganPengoperasianTuksTaskListComponent
              },
              { path: ':permitId', component: PerpanjanganPengoperasianTuksFormComponent },
              { path: ':permitId/checklist', component: PerpanjanganPengoperasianTuksChecklistFormComponent },
            ]
          }
        ],
      },
      {
        path: 'pembangunan', children: [
          {
            path: 'berita-acara', children: [
              { path: '', component: BeritaAcaraPerpanjanganPembangunanTuksListComponent },
              { path: 'create', component: BeritaAcaraPerpanjanganPembangunanTuksFormComponent },
              {
                path: 'assign-audit-date',
                data: { task: BeritaAcaraPerpanjanganPembangunanTuksTask.AssignAuditDate },
                component: BeritaAcaraPerpanjanganPembangunanTuksTaskListComponent
              },
              {
                path: 'port-authority-verification',
                data: { task: BeritaAcaraPerpanjanganPembangunanTuksTask.PortAuthorityVerification },
                component: BeritaAcaraPerpanjanganPembangunanTuksTaskListComponent
              },
              {
                path: 'navigation-district-verification',
                data: { task: BeritaAcaraPerpanjanganPembangunanTuksTask.NavigationDistrictVerification },
                component: BeritaAcaraPerpanjanganPembangunanTuksTaskListComponent
              },
              {
                path: 'port-authority-approval',
                data: { task: BeritaAcaraPerpanjanganPembangunanTuksTask.PortAuthorityApproval },
                component: BeritaAcaraPerpanjanganPembangunanTuksTaskListComponent
              },
              { path: ':baId', component: BeritaAcaraPerpanjanganPembangunanTuksFormComponent },
              { path: ':baId/checklist', component: BeritaAcaraPerpanjanganPembangunanTuksChecklistFormComponent },
            ]
          },
          {
            path: 'permit', children: [
              { path: '', component: PerpanjanganPembangunanTuksListComponent },
              {
                path: 'evaluator-approval',
                children: [
                  {
                    path: '', data: { task: PerpanjanganPembangunanTuksTask.EvaluatorApproval },
                    component: PerpanjanganPembangunanTuksTaskListComponent,
                  }
                ]
              },
              {
                path: 'coordinator-approval',
                data: { task: PerpanjanganPembangunanTuksTask.CoordinatorApproval },
                component: PerpanjanganPembangunanTuksTaskListComponent
              },
              {
                path: 'kasubdit-approval',
                data: { task: PerpanjanganPembangunanTuksTask.KasubditApproval },
                component: PerpanjanganPembangunanTuksTaskListComponent
              },
              {
                path: 'direktur-approval',
                data: { task: PerpanjanganPembangunanTuksTask.DirekturApproval },
                component: PerpanjanganPembangunanTuksTaskListComponent
              },
              {
                path: 'kabag-hukum-approval',
                data: { task: PerpanjanganPembangunanTuksTask.KabagHukumApproval },
                component: PerpanjanganPembangunanTuksTaskListComponent
              },
              {
                path: 'dirjen-approval',
                data: { task: PerpanjanganPembangunanTuksTask.DirjenApproval },
                component: PerpanjanganPembangunanTuksTaskListComponent
              },
              { path: ':permitId', component: PerpanjanganPembangunanTuksFormComponent },
              { path: ':permitId/checklist', component: PerpanjanganPembangunanTuksChecklistFormComponent },
            ]
          }
        ],
      },
      {
        path: 'pengembangan', children: [
          {
            path: 'berita-acara', children: [
              { path: '', component: BeritaAcaraPerpanjanganPengembanganTuksListComponent },
              { path: 'create', component: BeritaAcaraPerpanjanganPengembanganTuksFormComponent },
              {
                path: 'assign-audit-date',
                data: { task: BeritaAcaraPerpanjanganPengembanganTuksTask.AssignAuditDate },
                component: BeritaAcaraPerpanjanganPengembanganTuksTaskListComponent
              },
              {
                path: 'port-authority-verification',
                data: { task: BeritaAcaraPerpanjanganPengembanganTuksTask.PortAuthorityVerification },
                component: BeritaAcaraPerpanjanganPengembanganTuksTaskListComponent
              },
              {
                path: 'navigation-district-verification',
                data: { task: BeritaAcaraPerpanjanganPengembanganTuksTask.NavigationDistrictVerification },
                component: BeritaAcaraPerpanjanganPengembanganTuksTaskListComponent
              },
              {
                path: 'port-authority-approval',
                data: { task: BeritaAcaraPerpanjanganPengembanganTuksTask.PortAuthorityApproval },
                component: BeritaAcaraPerpanjanganPengembanganTuksTaskListComponent
              },
              { path: ':baId', component: BeritaAcaraPerpanjanganPengembanganTuksFormComponent },
              { path: ':baId/checklist', component: BeritaAcaraPerpanjanganPengembanganTuksChecklistFormComponent },
            ]
          },
          {
            path: 'permit', children: [
              { path: '', component: PerpanjanganPengembanganTuksListComponent },
              {
                path: 'evaluator-approval',
                children: [
                  {
                    path: '', data: { task: PerpanjanganPengembanganTuksTask.EvaluatorApproval },
                    component: PerpanjanganPengembanganTuksTaskListComponent,
                  }
                ]
              },
              {
                path: 'coordinator-approval',
                data: { task: PerpanjanganPengembanganTuksTask.CoordinatorApproval },
                component: PerpanjanganPengembanganTuksTaskListComponent
              },
              {
                path: 'kasubdit-approval',
                data: { task: PerpanjanganPengembanganTuksTask.KasubditApproval },
                component: PerpanjanganPengembanganTuksTaskListComponent
              },
              {
                path: 'kabag-hukum-approval',
                data: { task: PerpanjanganPengembanganTuksTask.KabagHukumApproval },
                component: PerpanjanganPengembanganTuksTaskListComponent
              },             
              {
                path: 'direktur-approval',
                data: { task: PerpanjanganPengembanganTuksTask.DirekturApproval },
                component: PerpanjanganPengembanganTuksTaskListComponent
              },
              {
                path: 'dirjen-approval',
                data: { task: PerpanjanganPengembanganTuksTask.DirjenApproval },
                component: PerpanjanganPengembanganTuksTaskListComponent
              },
              { path: ':permitId', component: PerpanjanganPengembanganTuksFormComponent },
              { path: ':permitId/checklist', component: PerpanjanganPengembanganTuksChecklistFormComponent },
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
          { path: '', component: BeritaAcaraPenyesuaianTuksListComponent },
          { path: 'create', component: BeritaAcaraPenyesuaianTuksFormComponent },
          {
            path: 'assign-audit-date',
            data: { task: BeritaAcaraPenyesuaianTuksTask.AssignAuditDate },
            component: BeritaAcaraPenyesuaianTuksTaskListComponent
          },
          {
            path: 'port-authority-verification',
            data: { task: BeritaAcaraPenyesuaianTuksTask.PortAuthorityVerification },
            component: BeritaAcaraPenyesuaianTuksTaskListComponent
          },
          {
            path: 'navigation-district-verification',
            data: { task: BeritaAcaraPenyesuaianTuksTask.NavigationDistrictVerification },
            component: BeritaAcaraPenyesuaianTuksTaskListComponent
          },
          {
            path: 'port-authority-approval',
            data: { task: BeritaAcaraPenyesuaianTuksTask.PortAuthorityApproval },
            component: BeritaAcaraPenyesuaianTuksTaskListComponent
          },
          { path: ':baId', component: BeritaAcaraPenyesuaianTuksFormComponent },
          { path: ':baId/checklist', component: BeritaAcaraPenyesuaianTuksChecklistFormComponent },
        ]
      },
      {
        path: 'permit', children: [
          { path: '', component: PenyesuaianTuksListComponent },
          {
            path: 'evaluator-approval',
            children: [
              {
                path: '', data: { task: PenyesuaianTuksTask.EvaluatorApproval },
                component: PenyesuaianTuksTaskListComponent,
              }
            ]
          },
          {
            path: 'coordinator-approval',
            data: { task: PenyesuaianTuksTask.CoordinatorApproval },
            component: PenyesuaianTuksTaskListComponent
          },
          {
            path: 'kasubdit-approval',
            data: { task: PenyesuaianTuksTask.KasubditApproval },
            component: PenyesuaianTuksTaskListComponent
          },
          {
            path: 'kabag-hukum-approval',
            data: { task: PenyesuaianTuksTask.KabagHukumApproval },
            component: PenyesuaianTuksTaskListComponent
          },          
          {
            path: 'direktur-approval',
            data: { task: PenyesuaianTuksTask.DirekturApproval },
            component: PenyesuaianTuksTaskListComponent
          },
          { path: ':permitId', component: PenyesuaianTuksFormComponent },
          { path: ':permitId/checklist', component: PenyesuaianTuksChecklistFormComponent },
        ]
      },
      {
        path: 'pemindahan', children: [
          { path: '', component: PemindahanTuksListComponent },
        ]
      },
    ],
  },
  {
    path: 'temporary', children: [
      { path: '', component: TuksTemporaryListComponent },
      { path: 'create', component: TuksTemporaryFormComponent },
      { path: ':tuksTemporaryId', component: TuksTemporaryFormComponent }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TuksRoutingModule { }
