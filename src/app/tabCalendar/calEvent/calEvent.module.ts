import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CalEventPage } from './calEvent.page';
// import { Calendar } from '@ionic-native/calendar/ngx';
// import { IonicPageModule } from 'ionic-angular';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: CalEventPage }])
  ],
  declarations: [CalEventPage]
})
export class CalEventPageModule {}
