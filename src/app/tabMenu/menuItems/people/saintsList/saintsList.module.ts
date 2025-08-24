import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SaintsListPage } from './saintsList.page';
import { PeopleListModule } from 'src/components/people-list/people-list.module';
import { PersonService } from 'src/services/person/person.service';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    PeopleListModule,
    RouterModule.forChild([{ path: '', component: SaintsListPage }])
  ],
  providers: [
      PersonService
  ],
  declarations: [SaintsListPage]
})
export class SaintsListPageModule {}
