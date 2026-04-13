import { NgModule } from '@angular/core';
import { SharedModule } from "@app/shared";
import { HomeComponent } from './components/home/home.component';
import { LayananRoutingModule } from './layanan.routing';
import { HomeCompanyComponent } from './components/home/home-company.component';
import { HomeEmployeeComponent } from './components/home/home-employee.component';
import { TaskListComponent } from './components/task/task-list.component';
import { TaskListFilterComponent } from './components/task/task-list-filter.component';
import { LayananTaskTranslatePipe } from './pipes/layanan-task-translate.pipe';
import { LayananTaskUrlPipe } from './pipes/layanan-task-url.pipe';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { MenuLayananCategoryComponent } from './components/menu-layanan/menu-layanan-category.component';
import { LayananCategoryCardComponent } from './components/menu-layanan/layanan-category-card.component';
import { LayananTaskListComponent } from './components/layanan-task/layanan-task-list.component';
import { LayananTaskListFilterComponent } from './components/layanan-task/layanan-task-list-filter.component';
import { LayananTaskAllStatusTranslatePipe } from './pipes/layanan-task-all-status-translate.pipe';

@NgModule({
  declarations: [  
    HomeComponent,
    HomeCompanyComponent,
    HomeEmployeeComponent,

    TaskListComponent,
    TaskListFilterComponent,

    LayananTaskListComponent,
    LayananTaskListFilterComponent,

    MenuLayananCategoryComponent,
    LayananCategoryCardComponent,

    // PIPES
    LayananTaskTranslatePipe,
    LayananTaskUrlPipe,
    LayananTaskAllStatusTranslatePipe
  ],
  imports: [
    SharedModule,
    LayananRoutingModule,
    NzPaginationModule
  ],
  exports: [],
  providers: [],
})
export class LayananModule { }
