import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tabPosts',
        children: [
          {
            path: '',
            loadChildren: '../tabPosts/tabPosts.router.module#TabPostsPageRoutingModule'
          }
        ]
      },
      {
        path: 'tabNotifs',
        children: [
          {
            path: '',
            loadChildren: '../tabNotifs/tabNotifs.module#TabNotifsPageModule'
          }
        ]
      },
      {
        path: 'tabCalendar',
        children: [
          {
            path: '',
            loadChildren: '../tabCalendar/tabCalendar.router.module#TabCalendarPageRoutingModule'
          }
        ]
      },
      {
        path: 'tabFriends',
        children: [
          {
            path: '',
            loadChildren: '../tabFriends/tabFriends.module#TabFriendsPageModule'
          }
        ]
      },
      {
        path: 'tabMenu',
        children: [
          {
            path: '',
            loadChildren: '../tabMenu/tabMenu.router.module#TabMenuPageRoutingModule'
          }
        ]
      },
      {
        path: 'personMenu',
        children: [
          {
            path: '',
            loadChildren: '../personMenu/personMenu.router.module#PersonMenuPageRoutingModule'
          }
        ]
      },
      {
        path: '',
        redirectTo: '/tabs/tabPosts',
        pathMatch: 'full'
      }
    ]
  }
  /*
  ,
  {
    path: '',
    redirectTo: '/tabs/tabPosts',
    pathMatch: 'full'
  }
  */
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class TabsPageRoutingModule {}
