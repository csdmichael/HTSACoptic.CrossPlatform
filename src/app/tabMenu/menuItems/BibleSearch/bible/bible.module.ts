import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BiblePage } from './bible.page';
import { BibleService } from 'src/services/bible/bible.service';
// import { IonicPageModule } from 'ionic-angular';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: BiblePage }])
  ],
  declarations: [BiblePage],
  providers: [BibleService]
})
export class BiblePageModule {}
