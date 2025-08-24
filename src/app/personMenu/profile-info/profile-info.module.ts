import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ProfileInfoPage } from './profile-info.page';
import { PersonService } from 'src/services/person/person.service';

const routes: Routes = [
  {
    path: '',
    component: ProfileInfoPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  providers: [PersonService],
  declarations: [ProfileInfoPage]
})
export class ProfileInfoPageModule {}
