import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddEmployeeComponent } from './component/add-employee/add-employee.component';
import { ViewAllEmployeesComponent } from './component/view-all-employees/view-all-employees.component';
import { ViewEmployeeByIdComponent } from './component/view-employee-by-id/view-employee-by-id.component';
import { UpdateEmployeeComponent } from './component/update-employee/update-employee.component';

const routes: Routes = [
  {path: 'add', component: AddEmployeeComponent},
  {path: 'viewAll', component: ViewAllEmployeesComponent},
  {path: 'viewById/:id', component: ViewEmployeeByIdComponent},
  {path: 'updateEmployee/:id', component: UpdateEmployeeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
