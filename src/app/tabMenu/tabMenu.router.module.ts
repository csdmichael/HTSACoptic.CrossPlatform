import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MenuItemsPageModule } from './menuItems/menuItems.module';

const routes: Routes = [
  {
    path: 'tabs/tabMenu',
    redirectTo: 'MenuItems',
    pathMatch: 'full'
  },
  {
    path: 'MenuItems', loadChildren: './menuItems/menuItems.module#MenuItemsPageModule'
  },
  {
    path: 'ChurchInfoPage', loadChildren: './menuItems/churchInfo/churchInfo.module#ChurchInfoPageModule'
  },
  {
    path: 'DirectionsPage', loadChildren: './menuItems/directions/directions.module#DirectionsPageModule'
  },
  {
    path: 'DonationsPage', loadChildren: './menuItems/donations/donations.module#DonationsPageModule'
  },
  {
    path: 'BiblePage', loadChildren: './menuItems/BibleSearch/bible/bible.module#BiblePageModule'
  },
  {
    path: 'BookChaptersPage', loadChildren: './menuItems/BibleSearch/bookChapters/bookChapters.module#BookChaptersPageModule'
  },
  {
    path: 'VersesPage', loadChildren: './menuItems/BibleSearch/verses/verses.module#VersesPageModule'
  },
  {
    path: 'BibleSettingsPage', loadChildren: './menuItems/BibleSearch/bibleSettings/bibleSettings.module#BibleSettingsPageModule'
  },
  {
    path: 'BibleFavoritesPage', loadChildren: './menuItems/BibleSearch/bibleFavorites/bibleFavorites.module#BibleFavoritesPageModule'
  },
  {
    path: 'PeoplePage', loadChildren: './menuItems/people/peopleList/peopleList.module#PeopleListPageModule'
  },
  {
    path: 'SaintsPage', loadChildren: './menuItems/people/saintsList/saintsList.module#SaintsListPageModule'
  },
  {
    path: 'PersonPage', loadChildren: './menuItems/people/personDetails/personDetails.module#PersonDetailsPageModule'
  },
  {
    path: 'MembersPage', loadChildren: './menuItems/people/membersList/membersList.module#MembersListPageModule'
  },
  {
    path: 'LibraryRouter', loadChildren: './menuItems/LibraryModule/library.router.module#LibraryPageRoutingModule'
  }
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes), MenuItemsPageModule
  ],
  exports: [RouterModule]
})
export class TabMenuPageRoutingModule {}
