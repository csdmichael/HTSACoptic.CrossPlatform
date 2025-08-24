import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TabMenuPageRoutingModule } from '../tabMenu/tabMenu.router.module';



@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    TabMenuPageRoutingModule
  ]
})
export class TabsPageModule {}
