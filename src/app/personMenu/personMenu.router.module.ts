
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PersonMenuPageModule } from './personMenu.module';

const routes: Routes = [
  {
    path: 'tabs/personMenu',
    redirectTo: 'PersonMenu',
    pathMatch: 'full'
  },
  {
    path: 'PersonMenu', loadChildren: '../personMenu/personMenu.module#PersonMenuPageModule'
  },
  {
    path: 'ProfileInfo', loadChildren: '../personMenu/profile-info/profile-info.module#ProfileInfoPageModule'
  },
  {
    path: 'ProfilePhoto', loadChildren: '../personMenu/profile-photo/profile-photo.module#ProfilePhotoPageModule'
  },
  {
    path: 'ChangePassword', loadChildren: '../personMenu/change-password/change-password.module#ChangePasswordPageModule'
  },
  {
    path: 'PrivacySettings', loadChildren: '../personMenu/privacy-settings/privacy-settings.module#PrivacySettingsPageModule'
  },
  {
    path: 'JoinChurch', loadChildren: '../personMenu/join-church/join-church.module#JoinChurchPageModule'
  },
  {
    path: 'JoinRequests', loadChildren: '../personMenu/join-requests/join-requests.module#JoinRequestsPageModule'
  },
  {
    path: 'MemberRequest', loadChildren: '../personMenu/member-request/member-request.module#MemberRequestPageModule'
  }
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes), PersonMenuPageModule
  ],
  exports: [RouterModule]
})
export class PersonMenuPageRoutingModule {}
