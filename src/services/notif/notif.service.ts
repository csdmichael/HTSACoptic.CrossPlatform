import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { AlertController } from '@ionic/angular';
import { CommonService } from '../CommonService';
import { OneSignal } from '@ionic-native/onesignal/ngx';
// import { EmailComposer } from '@ionic-native/email-composer/ngx';
import { SMS } from '@ionic-native/sms/ngx';
import { HttpService } from '../httpService';

@Injectable({
  providedIn: 'root'
})
export class NotifService {

  constructor(private alertController: AlertController, private commonService: CommonService, 
              private oneSignal: OneSignal,
              // private emailComposer: EmailComposer,
              private http: HttpService,
              private sms: SMS) { }

  // https://app.onesignal.com/login
  // https://devdactic.com/push-notifications-ionic-onesignal/

  public setupPushTagged(tagNames: string, tagValues: string) {
    // I recommend to put these into your environment.ts
    this.oneSignal.startInit(environment.oneSignalAppId, environment.googleProjectNum);

    if (tagNames !== '') {
      let tagNamesArr: string[];
      tagNamesArr = tagNames.split(',');
      let tagValuesArr: string[];
      tagValuesArr = tagValues.split(',');

      let ctr: number;
      for (ctr = 0; ctr < tagNamesArr.length; ctr++) {
        this.oneSignal.sendTag(tagNamesArr[ctr], tagValuesArr[ctr]);
      }
    }

    this.oneSignal.inFocusDisplaying(this.oneSignal.OSInFocusDisplayOption.None);

    // Notifcation was received in general
    this.oneSignal.handleNotificationReceived().subscribe(data => {
      const msg = data.payload.body;
      const title = data.payload.title;
      const additionalData = data.payload.additionalData;
      this.commonService.showAlert(title, msg, additionalData.task);
    });

    // Notification was really clicked/opened
    this.oneSignal.handleNotificationOpened().subscribe(data => {
      // Just a note that the data is a different place here!
      const additionalData = data.notification.payload.additionalData;

      this.commonService.showAlert('Notification opened', 'You already read this before', additionalData.task);
    });

    this.oneSignal.endInit();
  }

  public setupPush() {
    this.setupPushTagged('', '');
  }

  private getRandomIntInclusive(min, max): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min; // The maximum is inclusive and the minimum is inclusive 
  }

  // ----------------------------------------------------------------------------------------------------
  // ---------------------------------------- Random Code Generator -------------------------------------
  // ----------------------------------------------------------------------------------------------------
  getRandomInt(): number {
    return this.getRandomIntInclusive(1000, 9999);
  }



  // ----------------------------------------------------------------------------------------------------
  // ---------------------------------------- Email -----------------------------------------------------
  // ----------------------------------------------------------------------------------------------------

  public sendAccountActivationEmail(toAddress: string) {
    this.http.post('api/notif/emailAccountActivationCode/' + toAddress, null, false);
  }

  /*
  public sendAccountActivationEmail(toAddress: string) {

    let code: number;

    code = this.getRandomInt();

    this.sendEmail(
      toAddress,
      'myaacoub@virtusa.com',
      'HTSA Coptic - Account Activation Code',
      'Your Activation Code: <b>' + code.toString() + '</b>'
    );
  }

  public sendEmail(toAddress: string,
                   ccAddress: string,
                   emailSubject: string,
                   emailBody: string) {
    this.emailComposer.isAvailable().then((available: boolean) => {
      if (available) {
        // Now we know we can send
      }
     });

    const email = {
      from: 'HTSA Coptic App',
      to: toAddress,
       cc: ccAddress,
       subject: emailSubject,
       body: emailBody,
       isHtml: true
    };
    // bcc: ['john@doe.com', 'jane@doe.com'],

       attachments: [
         'file://img/logo.png',
         'res://icon.png',
         'base64:icon.png//iVBORw0KGgoAAAANSUhEUg...'
       ],


     // Send a text message using default options
    this.emailComposer.open(email);
  }

  */

  // ----------------------------------------------------------------------------------------------------
  // ---------------------------------------- SMS -----------------------------------------------------
  // ----------------------------------------------------------------------------------------------------

  public sendPhoneVerificationSMS(toPhone: string) {

    let code: number;

    code = this.getRandomInt();

    this.sendSMS(
      toPhone,
      'Your Phone Verification Code: <b>' + code.toString() + '</b>'
    );
  }

  public sendSMS(toPhone: string, msg: string) {
    // Send a text message using default options
    this.sms.send(toPhone, msg);
  }

}
