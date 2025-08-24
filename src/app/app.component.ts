import { Component } from '@angular/core';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
// import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NotifService } from 'src/services/notif/notif.service';
import { AdsService } from 'src/services/ads/ads.service';
import { CommonService } from 'src/services/CommonService';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html'
})
export class AppComponent {


  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private commonService: CommonService,
    private router: Router,
    private notifService: NotifService,
    private adsService: AdsService
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
      this.commonService.setCurrentPlatform();
      this.router.navigate(['login']);
      // this.router.navigate(['activateAccount']);
      try {

        if (environment.platformInfo !== 'web') {
          // OneSignal Code start:
          this.notifService.setupPush();
          // OneSignal Code End

          this.adsService.showBannerAdMob();
          // this.adsService.showBannerFacebook();
        }

      } catch (ex) {
        alert(ex);
      }
    });
  }




}
