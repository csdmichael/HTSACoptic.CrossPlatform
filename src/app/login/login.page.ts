
import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { AlertController } from '@ionic/angular';

import { InAppBrowserOptions, InAppBrowser } from '@ionic-native/in-app-browser';
import { CommonService } from 'src/services/CommonService';
import { UserInfo } from 'src/models/regResponse';
import { AppVersionFeature } from 'src/models/app/appVersionFeature';
import { environment } from 'src/environments/environment';
import { StorageService } from 'src/services/storage/storage.service';

@Component({
    selector: 'login.page',
    templateUrl: 'login.page.html',
    styleUrls: ['login.page.scss']
})
export class LoginPage {

  events: Array<any>;
  errorMessage: string;
  loading: Promise<HTMLIonLoadingElement>;
  imagesRoot: string;
  platformValue: string;
  showDownloadAppIcons: boolean;
  appVersionInfo: string;
  appReleaseDate: string;
  private appVersionFeatureList: AppVersionFeature[];
  private currVersionId: string;
  private upgradeAction: string;

  constructor(private router: Router, public auth: AuthService, public alertCtrl: AlertController,
              private commonService: CommonService, private storage: StorageService
                /*public loadingCtrl: LoadingController,
                public toastCtrl: ToastController*/) {

      this.imagesRoot = localStorage.getItem('ImagesFolder');
      this.platformValue = this.commonService.getPlatform();
      this.appVersionInfo = this.commonService.getAppVersion();
      this.appReleaseDate = this.commonService.getAppReleaseDate();
      if (this.platformValue === 'dom' || this.platformValue === 'web' || this.platformValue === 'mobileweb') {
        this.showDownloadAppIcons = true;
      } else {
        this.showDownloadAppIcons = false;
      }
      this.currVersionId = environment.appVersionNumber;
      this.upgradeAction = 'NONE';
      this.checkAppVersionAndAutoLogin();
  }

  autoLogin() {
    this.auth.getAccessToken().then(
      (token) => {
        if (token !== null && token !== undefined) {
          const userData: UserInfo = this.auth.decodeToken(token);
          this.storage.initAllStorage(userData, token);
          this.router.navigate(['tabs', 'tabPosts']);
        }
      },
      (error: Error) => {
        this.commonService.presentToastTop(error.message);
      }
    );
  }

  async alertToUpgrade() {
      const upgradeMsg = 'Your App Version {' + environment.appVersionNumber + '} is outdated!<br/>'
            + 'Latest App Version is: ' + this.currVersionId + '<br/>'
            + 'Do you want to upgrade to latest version?';
      const alert = await this.alertCtrl.create({
        header: 'App Upgrade',
        message: upgradeMsg,
        buttons: [
          {
            text: 'No',
            handler: () => {
              console.log('Cancel clicked');
              this.autoLogin();
            }
          },
          {
            text: 'Yes',
            handler: () => {
              this.commonService.goToAppStore();
            }
          }
        ]
      });
      alert.present();
    }

  checkAppVersionAndAutoLogin() {
      // this.commonService.ShowLoadingByTimer('Loading, please wait...', 3000);
      // tslint:disable-next-line: deprecation
      this.commonService.getAppVersions().subscribe(
        (data) => {
          // this.commonService.HideLoading();
          this.appVersionFeatureList = data.AppVersionsList;

          let currAppVersionFeature: AppVersionFeature;

          // tslint:disable-next-line: prefer-for-of
          for (let ctr = 0; ctr < this.appVersionFeatureList.length; ctr++) {
            currAppVersionFeature = this.appVersionFeatureList[ctr];
            if (currAppVersionFeature.IsLatest === 1) {
              this.currVersionId = currAppVersionFeature.VersionId;
            }
            if (currAppVersionFeature.VersionId === environment.appVersionNumber
                || currAppVersionFeature.VersionId === 'v ' + environment.appVersionNumber) {
              this.upgradeAction = currAppVersionFeature.UpgradeAction;
            }
          }

          // If your app version is older than current version
          if (environment.appVersionNumber < this.currVersionId && environment.platformInfo !== 'web') {
            if (this.upgradeAction === 'FORCE') {
              this.router.navigate(['appUpgrade']);
            } else if (this.upgradeAction === 'ALERT') {
              this.alertToUpgrade();
            } else {
              this.autoLogin();
            }
          } else {
            this.autoLogin();
          }

        },
        (error: Error) => {
          // this.commonService.HideLoading();
          this.commonService.presentToastTop(error.message);
        }
      );
    }


  Register() {
    this.router.navigate(['register']);
  }

  showAppVersions() {
    let navExtras: NavigationExtras;
    navExtras = {
      state: {
        AppVersionsFeatures: this.appVersionFeatureList
      }
    };
    this.router.navigate(['appVersions'], navExtras);
  }

  DownloadAndroid() {
    let androidUrl: string;
    androidUrl = environment.androidAppUrl;

    const options: InAppBrowserOptions = {
      zoom: 'no'
    };

    // Opening a URL and returning an InAppBrowserObject
    const browser = InAppBrowser.create(androidUrl, '_self', options);

   // Inject scripts, css and more with browser.X
  }

  DownloadIOS() {
    let iosUrl: string;
    iosUrl = environment.iosAppUrl;

    const options: InAppBrowserOptions = {
      zoom: 'no'
    };

    // Opening a URL and returning an InAppBrowserObject
    const browser = InAppBrowser.create(iosUrl, '_self', options);

   // Inject scripts, css and more with browser.X
  }

  ChurchWebsite() {
    let churchWebsiteUrl: string;
    churchWebsiteUrl = 'https://htsacoptic.com/';

    const options: InAppBrowserOptions = {
      zoom: 'no'
    };

    // Opening a URL and returning an InAppBrowserObject
    const browser = InAppBrowser.create(churchWebsiteUrl, '_blank', options);

   // Inject scripts, css and more with browser.X
  }


  UserAgreement() {
    // this.navCtrl.push('UserAgreementPage');
    this.router.navigate(['userAgreement']);
  }

  PrivacyPolicy() {
    // this.navCtrl.push('PrivacyPolicyPage');
    this.router.navigate(['privacyPolicy']);
  }


  Guest() {
    // this.rest.setLocalStorageVals("Guest", "Guest", "Guest", "HVN", "User", "User", "NA.jpg");
    // this.rest.initSecure("Guest");
    // this.navCtrl.setRoot('TabsPage');
    this.router.navigate(['tabs', 'tabPosts']);
  }

  login() {
    this.router.navigate(['signIn']);
  }
}
