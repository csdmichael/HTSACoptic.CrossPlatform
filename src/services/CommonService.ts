import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Module } from 'src/models/module.model';
import { LoadingController, Platform, ToastController, AlertController } from '@ionic/angular';
import { environment } from 'src/environments/environment';
import { generalModules } from 'src/constants/generalModules';
import { HttpService } from './httpService';
import { memberModules } from 'src/constants/memberModules';
import { InAppBrowserOptions, InAppBrowser } from '@ionic-native/in-app-browser';

///////////////////////////////////////////////////////////////////////
////// HTSA, Cheshire, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////


export interface ChModules {
  ModulesList: Module[];
}


@Injectable()
export class CommonService {

  private currPlatform: string;

    // APIs Config
    // -------------
    private docServerURL = '../assets';
    private cloudStorageURL;
    private appVersionInfo;
    private appReleaseDate;

    private apiChurchesUrl: string;


    private postImagesRoot: string;
    private peopleImagesRoot: string;
    private calendarImagesRoot: string;


    public tokenVal; // = 'itadminmastertoken!!!';

    // public members
    // ------------------
    public imagesRoot;
    public htmlRoot;
    public docsRoot;
    // public http;
    public loadingComponent;

    constructor(public http: HttpService, public loadingController: LoadingController, public platform: Platform,
                private toastCtrl: ToastController,
                private alertController: AlertController) {
        console.log('Hello Common Service');
        this.cloudStorageURL = environment.cloudStorageURL;
        this.appVersionInfo = environment.appVersionNumber;
        this.appReleaseDate = environment.appReleaseDate;
        // this.http = http;
        this.loadingComponent = null;

        this.initLocalStorage();
        this.loadDefaults();
        this.setCurrentPlatform();
      }

      public getTimeStamp(): string {
        let timestamp = '';
        const todayTime = new Date();
        timestamp = todayTime.getFullYear().toString() + '-' +
                    todayTime.getMonth().toString() + '-' +
                    todayTime.getDay().toString()  + 'T' +
                    todayTime.getHours().toString() + '-' +
                    todayTime.getMinutes().toString();
        return timestamp;
      }

      async presentAlert(title: string, msg: string) {
        const alert = await this.alertController.create({
          header: title,
          message: msg,
          buttons: ['OK']
        });

        await alert.present();
      }

      getPlatform() {
        return environment.platformInfo;
        // return localStorage.getItem('CurrPlatform');
        /*
        this.platform.ready().then((source) => {

          console.log('running on ' + source);
          localStorage.setItem('platform', source);

          if (localStorage.getItem('platform') == null) {
          if (this.platform.is('android')) {
            console.log('running on Android device!');
            localStorage.setItem('platform', 'android');
          } else if (this.platform.is('ios')) {
            console.log('running on iOS device!');
            localStorage.setItem('platform', 'ios');
          } else if (this.platform.is('mobileweb')) {
            console.log('running in a browser on mobile!');
            localStorage.setItem('platform', 'mobileweb');
          } else {
              console.log('running in a browser on mobile!');
              localStorage.setItem('platform', 'web');
            }
          }
      });
      */
    }

    initLocalStorage() {
        // this.apiModulesURL = this.docServerURL + '/data/Modules/modules_church_v1.json';
        this.imagesRoot = this.docServerURL + '/icon';
        // this.docsRoot = this.docServerURL + '/documents';
        // this.htmlRoot = this.docServerURL + '/html';
        this.postImagesRoot = this.cloudStorageURL + '/posts';
        this.peopleImagesRoot = this.cloudStorageURL + '/people';
        this.calendarImagesRoot = this.cloudStorageURL + '/calendar';


        localStorage.setItem('ImagesFolder', this.imagesRoot);
        // localStorage.setItem('HtmlFolder', this.htmlRoot);
        // localStorage.setItem('DocsFolder', this.docsRoot);
        localStorage.setItem('PostsContainer', this.postImagesRoot);
        localStorage.setItem('PeopleContainer', this.peopleImagesRoot);
        localStorage.setItem('CalendarContainer', this.calendarImagesRoot);
    }

    public getPostsContainerRoot(): string {
      return localStorage.getItem('PostsContainer').toString();
    }

    public getPeopleContainerRoot(): string {
      return localStorage.getItem('PeopleContainer').toString();
    }


    loadDefaults() {
      // this.tokenVal = tokenValue;
      // localStorage.setItem('token', tokenValue);
      localStorage.setItem('defChurch', environment.defChurchId);
      this.loadAPIsURLs();

    }

    getDefaultChurchId(): string {
      let defChurch = localStorage.getItem('defChurch');
      if (defChurch === undefined || defChurch === null) {
        defChurch = environment.defChurchId;
        localStorage.setItem('defChurch', defChurch);
      }
      return defChurch;
    }

    isGuest(): boolean {
      if (localStorage.getItem('ACCESS_TOKEN') === undefined || localStorage.getItem('ACCESS_TOKEN') === null) {
        return true;
      } else {
        return false;
      }
    }

    isChurchAdmin(): boolean {
      const defChurch = localStorage.getItem('defChurch');
      const adminOnChurches = localStorage.getItem('adminOnChurches');
      if (adminOnChurches === null || adminOnChurches === undefined) {
        return false;
      } else if (adminOnChurches.includes(defChurch, 0)) {
        return true;
      } else {
        return false;
      }
    }

    isAppAdmin(): boolean {
      return (localStorage.getItem('isAppAdmin') === 'true' ? true : false);
    }

    getAppVersion() {
      return this.appVersionInfo;
    }

    getAppReleaseDate() {
      return this.appReleaseDate;
    }

  setCurrentPlatform() {
    if (this.platform.is('cordova')) {
      this.currPlatform = 'cordova';
    } else if (this.platform.is('ipad')) {
      this.currPlatform = 'ipad';
    } else if (this.platform.is('iphone')) {
      this.currPlatform = 'iphone';
    } else if (this.platform.is('ios')) {
      this.currPlatform = 'ios';
    } else if (this.platform.is('android')) {
      this.currPlatform = 'android';
    } else if (this.platform.is('phablet')) {
      this.currPlatform = 'phablet';
    } else if (this.platform.is('tablet')) {
      this.currPlatform = 'tablet';
    } else if (this.platform.is('mobile')) {
      this.currPlatform = 'mobile';
    } else if (this.platform.is('mobileweb')) {
      this.currPlatform = 'mobileweb';
    } else if (this.platform.is('pwa')) {
      this.currPlatform = 'pwa';
    } else if (this.platform.is('desktop')) {
      this.currPlatform = 'desktop';
    } else if (this.platform.is('hybrid')) {
      this.currPlatform = 'hybrid';
    }

    // alert('Current Platform: ' + this.currPlatform);
    localStorage.setItem('CurrPlatform', this.currPlatform);
  }


    loadAPIsURLs() {
      this.tokenVal = localStorage.getItem('token');
    }

    goToAppStore() {
      let appUrl: string;
      if (environment.platformInfo === 'ios') {
        appUrl = environment.iosAppUrl;
      } else if (environment.platformInfo === 'android') {
        appUrl = environment.androidAppUrl;
      } else {
        appUrl = environment.iosAppUrl;
      }
      const options: InAppBrowserOptions = {
        zoom: 'no'
      };
      // Opening a URL and returning an InAppBrowserObject
      const browser = InAppBrowser.create(appUrl, '_system', options);
    }

    public getFileStorageURL(): string {
      return environment.fileStorageURL;
    }

    public getStorageSASToken(): string {
      return environment.storageSASToken;
    }

    // -----------------------------------------------------------------------------------------------------
    // --------------------------------HTTP GET METHODS-----------------------------------------------------
    // -----------------------------------------------------------------------------------------------------

    getGeneralModules(): any {
        return generalModules;
    }

    getMemberModules(): any {
      return memberModules;
  }

    public getAppVersions(): Observable<any>  {
      return this.http.get('api/app/versions');
  }

    // ------------------------------------------------------------------------------------------------
    // ---------------------- UI METHODS --------------------------------------------------------------
    // ------------------------------------------------------------------------------------------------

    async presentToast(msg: string) {
      const toast = await this.toastCtrl.create({
        message: msg,
        duration: 3000,
        position: 'bottom'
      });
      toast.present();
    }

    async presentToastTop(msg: string) {
      const toast = await this.toastCtrl.create({
        message: msg,
        duration: 3000,
        position: 'top'
      });
      toast.present();
    }

    async presentToastTopDuration(msg: string, durationVal: number) {
      const toast = await this.toastCtrl.create({
        message: msg,
        duration: 3000,
        position: 'top'
      });
      toast.present();
    }

    async showAlert(title, msg, task) {
      const alert = await this.alertController.create({
        header: title,
        subHeader: msg,
        buttons: [
          {
            text: `Action: ${task}`,
            handler: () => {
              // E.g: Navigate to a specific screen
            }
          }
        ]
      });
      alert.present();
    }


    async ShowLoading(msg: string) {
      try {
        if (this.loadingComponent == null) {
          // const loadingController = document.querySelector('ion-loading-controller');
          // await loadingController.componentOnReady();
          this.loadingComponent = await this.loadingController.create({
            message: msg,
            showBackdrop: true
          });
          await this.loadingComponent.present();
        }
      } catch (ex) { }
    }

    async ShowLoadingByTimer(msg: string, durationInMSec: number) {
      try {
        if (this.loadingComponent == null) {
          // const loadingController = document.querySelector('ion-loading-controller');
          // await loadingController.componentOnReady();
          this.loadingComponent = await this.loadingController.create({
            message: msg,
            duration: durationInMSec
          });
          await this.loadingComponent.present();
        }
      } catch (ex) { }
    }

    async HideLoading() {
      try {
        if (this.loadingComponent) { await this.loadingComponent.dismiss(); this.loadingComponent = null; }
      } catch (ex) { }
    }


}
