import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { JoinRequestsPage } from './join-requests.page';
import { PeopleListModule } from 'src/components/people-list/people-list.module';
import { PersonService } from 'src/services/person/person.service';

const routes: Routes = [
  {
    path: '',
    component: JoinRequestsPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PeopleListModule,
    RouterModule.forChild(routes)
  ],
  providers: [PersonService],
  declarations: [JoinRequestsPage]
})
export class JoinRequestsPageModule {}
