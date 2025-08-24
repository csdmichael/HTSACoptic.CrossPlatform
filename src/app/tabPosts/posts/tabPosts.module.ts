import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TabPostsPage } from './tabPosts.page';
import { PostsService } from 'src/services/posts/posts.service';
import { PersonMenuModule } from 'src/components/person-menu/person-menu.module';
import { PersonService } from 'src/services/person/person.service';
// import { IonicPageModule } from 'ionic-angular';



@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    PersonMenuModule,
    RouterModule.forChild([{ path: '', component: TabPostsPage }])
  ],
  declarations: [
    TabPostsPage
  ],
  providers: [PostsService, PersonService]
})
export class TabPostsPageModule {
}
