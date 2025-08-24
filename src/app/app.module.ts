import { FormsModule } from '@angular/forms';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';


import { CommonService } from '../services/CommonService';
import { HttpClientModule } from '@angular/common/http';
import { TabsPage } from './tabs/tabs.page';
import { TabsPageRoutingModule } from './tabs/tabs.router.module';
import { TabsPageModule } from './tabs/tabs.module';
import { OneSignal } from '@ionic-native/onesignal/ngx';
import { AdMobFree } from '@ionic-native/admob-free/ngx';
import { Calendar } from '@ionic-native/calendar/ngx';
import { AuthService } from '../services/auth/auth.service';
import { IonicStorageModule } from '@ionic/storage';
import { NotifService } from 'src/services/notif/notif.service';
import { AdsService } from 'src/services/ads/ads.service';
import { EmailComposer } from '@ionic-native/email-composer/ngx';
import { SMS } from '@ionic-native/sms/ngx';
import { HttpService } from 'src/services/httpService';
// import { AutoCompleteModule } from 'ionic4-auto-complete';
import { Camera } from '@ionic-native/camera/ngx';
import { Base64 } from '@ionic-native/base64/ngx';
import { File } from '@ionic-native/file/ngx';
import { FileDownloadService } from 'src/services/fileDownload/file-download.service';
import { FileOpener } from '@ionic-native/file-opener/ngx';
import { FileTransfer } from '@ionic-native/file-transfer/ngx';
// import { IonicAudioModule, defaultAudioProviderFactory, CordovaMediaProvider, WebAudioProvider } from 'ionic-audio';
// import { IonTextAvatar } from 'ionic-text-avatar';

/*
export function myCustomAudioProviderFactory() {
  return (window.hasOwnProperty('cordova')) ? new CordovaMediaProvider() : new WebAudioProvider();
}
*/

@NgModule({
  declarations: [AppComponent, TabsPage],
  entryComponents: [],
// tslint:disable-next-line: deprecation
  imports: [
    FormsModule,
    TabsPageRoutingModule,
    TabsPageModule,
    IonicStorageModule.forRoot(),
    // IonicAudioModule.forRoot(defaultAudioProviderFactory),
    // MbscModule,
    // AutoCompleteModule,
    BrowserModule, IonicModule.forRoot(), AppRoutingModule, HttpClientModule],
  providers: [
    StatusBar,
    SplashScreen,
    CommonService,
    HttpService,
    FileDownloadService,
    FileOpener,
    // tslint:disable-next-line: deprecation
    FileTransfer,
    File,
    OneSignal,
    AdMobFree,
    EmailComposer,
    SMS,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
    , Calendar
    , Camera
    , Base64
    , AuthService
    , NotifService
    , AdsService
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
