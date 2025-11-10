import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Table } from './table/table';

const routes: Routes = [

  {
    path:'',
    component: Table
  },

  {
    path:'**',
    redirectTo:''
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
