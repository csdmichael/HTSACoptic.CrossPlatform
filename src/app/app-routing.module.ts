import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';


const routes: Routes = [
  {
    path: '*',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  { path: 'appUpgrade', loadChildren: './appUpgrade/appUpgrade.module#AppUpgradePageModule' },
  { path: 'activateAccount', loadChildren: './activateAccount/activateAccount.module#ActivateAccountPageModule' },
  { path: 'signIn', loadChildren: './signIn/signIn.module#SignInPageModule' },
  { path: 'privacyPolicy', loadChildren: './privacyPolicy/privacyPolicy.module#PrivacyPolicyPageModule' },
  { path: 'appVersions', loadChildren: './appVersions/appVersions.module#AppVersionsPageModule' },
  { path: 'register', loadChildren: './register/register.module#RegisterPageModule' },
  { path: 'userAgreement', loadChildren: './userAgreement/userAgreement.module#UserAgreementPageModule' },
  { path: 'tabs', loadChildren: './tabs/tabs.router.module#TabsPageRoutingModule' },
  { path: 'login', loadChildren: './login/login.module#LoginPageModule' }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, useHash: true })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
