import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookChaptersPage } from './bookChapters.page';
// import { IonicPageModule } from 'ionic-angular';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: BookChaptersPage }])
  ],
  declarations: [BookChaptersPage]
})
export class BookChaptersPageModule {}
