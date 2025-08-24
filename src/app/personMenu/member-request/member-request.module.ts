import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MemberRequestPage } from './member-request.page';
import { PersonDetailsModule } from 'src/components/person-details/person-details.module';
import { PersonService } from 'src/services/person/person.service';
// import { TabsPageModule } from 'src/app/tabs/tabs.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    PersonDetailsModule,
    RouterModule.forChild([{ path: '', component: MemberRequestPage }])
  ],
  providers: [PersonService],
  declarations: [MemberRequestPage]
})
export class MemberRequestPageModule {}
