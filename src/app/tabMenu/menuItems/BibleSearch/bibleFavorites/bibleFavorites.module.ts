import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BibleFavoritesPage } from './bibleFavorites.page';
import { FavVersesModule } from 'src/components/fav-verses/fav-verses.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    FavVersesModule,
    RouterModule.forChild([{ path: '', component: BibleFavoritesPage }])
  ],
  declarations: [BibleFavoritesPage]
})
export class BibleFavoritesPageModule {}
