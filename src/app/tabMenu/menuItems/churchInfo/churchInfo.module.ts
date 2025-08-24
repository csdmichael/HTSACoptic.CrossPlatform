import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChurchInfoPage } from './churchInfo.page';
// import { IonicPageModule } from 'ionic-angular';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: ChurchInfoPage }])
  ],
  declarations: [ChurchInfoPage]
})
export class ChurchInfoPageModule {}
