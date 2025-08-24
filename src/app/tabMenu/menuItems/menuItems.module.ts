import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuItemsPage } from './menuItems.page';
import { PersonMenuModule } from 'src/components/person-menu/person-menu.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    PersonMenuModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: MenuItemsPage }])
  ],
  declarations: [MenuItemsPage]
})
export class MenuItemsPageModule {}
