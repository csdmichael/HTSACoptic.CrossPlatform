import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabPostsPageModule } from './posts/tabPosts.module';

const routes: Routes = [
  {
    path: 'tabs/tabPosts',
    redirectTo: 'Posts',
    pathMatch: 'full'
  },
  {
    path: 'Posts', loadChildren: './posts/tabPosts.module#TabPostsPageModule'
  },
  {
    path: 'ManagePostPage', loadChildren: './posts/managePost/managePost.module#ManagePostPageModule'
  }
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes), TabPostsPageModule
  ],
  exports: [RouterModule]
})
export class TabPostsPageRoutingModule {}
