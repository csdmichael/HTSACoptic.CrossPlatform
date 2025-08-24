import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PeopleListPage } from './peopleList.page';
import { PeopleListModule } from 'src/components/people-list/people-list.module';
import { PersonService } from 'src/services/person/person.service';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    PeopleListModule,
    RouterModule.forChild([{ path: '', component: PeopleListPage }])
  ],
  providers: [
      PersonService
  ],
  declarations: [PeopleListPage]
})
export class PeopleListPageModule {}
