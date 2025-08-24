import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabCalendarPageModule } from './tabCalendar.module';

const routes: Routes = [
  {
    path: 'tabs/tabCalendar',
    redirectTo: 'CalendarPage',
    pathMatch: 'full'
  },
  {
    path: 'CalendarPage', loadChildren: './tabCalendar.module#TabCalendarPageModule'
  },
  {
    path: 'CalEventPage', loadChildren: './calEvent/calEvent.module#CalEventPageModule'
  }
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes), TabCalendarPageModule
  ],
  exports: [RouterModule]
})
export class TabCalendarPageRoutingModule {}
