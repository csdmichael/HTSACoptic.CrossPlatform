import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { AdMobFreeBannerConfig, AdMobFree } from '@ionic-native/admob-free/ngx';


declare var FacebookAds: any;

@Injectable({
  providedIn: 'root'
})
export class AdsService {

  constructor(private admob: AdMobFree) { }

  /*
  showBannerFacebook() {
    if (FacebookAds) {
        const options = {
          adId: '763416880384578_1088816394511290',
          adSize: 'SMART_BANNER',
          isTesting: false,
          autoShow: true
        };
        // tslint:disable-next-line: only-arrow-functions
        FacebookAds.createBanner(options, function(data) {
          FacebookAds.showBanner(8);
        // tslint:disable-next-line: only-arrow-functions
        }, function(err){});
      }
  }
  */

  showBannerAdMob() {

    let bannerConfig: AdMobFreeBannerConfig;
    if (environment.platformInfo === 'android') {
      bannerConfig = {
          isTesting: false, // Remove in production
          autoShow: true,
          id: environment.adMobAndroidUnitId // Android Unit Id
      };
    } else if (environment.platformInfo === 'ios') {
      bannerConfig = {
          isTesting: false, // Remove in production
          autoShow: true,
          id: environment.adMobIosUnitId // ios Unit Id
      };
    }

    this.admob.banner.config(bannerConfig);

    this.admob.banner.prepare().then(() => {
        // success
    }).catch(e => console.log(e));
  }
}


