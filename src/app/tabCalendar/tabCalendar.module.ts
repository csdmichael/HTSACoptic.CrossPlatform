import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabCalendarPage } from './tabCalendar.page';
import { FormsModule } from '@angular/forms';
import { PersonMenuModule } from 'src/components/person-menu/person-menu.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    PersonMenuModule,
    RouterModule.forChild([{ path: '', component: TabCalendarPage }])
  ],
  declarations: [
    TabCalendarPage
  ]
})
export class TabCalendarPageModule {}
