import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { LocationMasterComponent } from './components/location-master/location-master.component';

const routes: Routes = [
  {
    path: '', component: DashboardComponent, children: [
    { path: 'location-master', component: LocationMasterComponent }
    ]
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }