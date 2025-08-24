import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { AuthService } from 'src/services/auth/auth.service';
import { NotifService } from 'src/services/notif/notif.service';
import { StorageService } from 'src/services/storage/storage.service';

@Component({
  selector: 'app-signIn',
  templateUrl: 'signIn.page.html',
  styleUrls: ['signIn.page.scss']
})
export class SignInPage {
  public userIdVal: string;
  public passwordVal: string;

  constructor(private router: Router,
              private common: CommonService,
              private authService: AuthService,
              private notif: NotifService,
              private storage: StorageService) {}

  SignIn() {
    // this.navCtrl.pop();
    if (this.userIdVal === null || this.userIdVal === undefined) {
      this.common.presentToastTop('Enter your email!');
    } else if (this.passwordVal === null || this.passwordVal === undefined) {
      this.common.presentToastTop('Enter your password!');
    } else {
      // tslint:disable-next-line: prefer-const

      this.authService.login(this.userIdVal, this.passwordVal).subscribe(
        (data) => {
          console.log('what is in the data ', data);

          if (!data.IsSuccess) {
            // this.commonService.HideLoading();
            this.common.presentToastTop(data.Message);
          } else {
            // this.commonService.HideLoading();
            if (data.user.Role === 'InactiveUser') {
              this.storage.initLocalStorage(data.user, data.user.ACCESS_TOKEN);
              this.common.presentToastTop('Please, either activate your account or delete it!');
              this.router.navigate(['activateAccount']);
            } else {
              this.storage.initAllStorage(data.user, data.user.ACCESS_TOKEN);
              // this.common.presentToastTop('Welcome ' + data.user.DisplayName);
              this.notif.setupPushTagged('PersonId,DisplayName', data.user.PersonId.toLowerCase() + ',' + data.user.DisplayName);
              this.router.navigate(['tabs', 'tabPosts']);
            }
          }

        },
        (error: Error) => {
          // this.commonService.HideLoading();
          this.common.presentToastTop(error.message);
        }
      );
    }
  }

  Cancel() {
    this.router.navigate(['login']);
  }

  goToPreviousPage() {
    this.router.navigate(['login']);
  }

  ResetPassword() {

    if (this.userIdVal === null || this.userIdVal === undefined) {
      this.common.presentToastTop('Enter your email!');
    } else {
      // tslint:disable-next-line: prefer-const

      this.authService.resetPassword(this.userIdVal).subscribe(
        (data) => {
          console.log('what is in the data ', data);

          if (!data.IsSuccess) {
            // this.commonService.HideLoading();
            this.common.presentToastTop(data.Message);
          } else {
            this.common.presentToastTopDuration('A new temporary password has been emailed to you.\r\n' +
            'Please, check your Spam and Junk folders if not found in your inbox!', 8000);
          }

        },
        (error: Error) => {
          // this.commonService.HideLoading();
          this.common.presentToastTop(error.message);
        }
      );
    }

  }

}
