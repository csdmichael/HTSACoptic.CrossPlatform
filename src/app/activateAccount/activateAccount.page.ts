import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { AuthService } from 'src/services/auth/auth.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-activateAccount',
  templateUrl: 'activateAccount.page.html',
  styleUrls: ['activateAccount.page.scss']
})
export class ActivateAccountPage {
  public activationCode: string;
  // private userIdVal: string;

  constructor(private router: Router, private common: CommonService, private authService: AuthService, private alertCtrl: AlertController) {
    // this.userIdVal = localStorage.getItem('email');
  }

  Activate() {
    // this.navCtrl.pop();
    if (this.activationCode === null || this.activationCode === undefined) {
      this.common.presentToastTop('Enter Activation Code!');
    } else if (this.activationCode.toString().length !== 6) {
      this.common.presentToastTop('Invalid Activation Code!');
    } else {
      // this.common.presentAlert('Activation Code', this.activationCode);

      this.authService.activateAccount(this.activationCode).subscribe(
        (data) => {
          console.log('what is in the data ', data);

          if (!data.IsSuccess) {
            // this.commonService.HideLoading();
            this.common.presentToastTop(data.Message);
          } else {
            this.common.presentToastTop('Your account has been activated!\r\n' + 'Now, you can login as an Active User.');
            this.router.navigate(['login']);
          }
        },
        (error: Error) => {
          // this.commonService.HideLoading();
          this.common.presentToastTop(error.message);
        }
      );
    }
  }

  Resend() {
    this.authService.resendActivationCode().subscribe(
      (data) => {
        console.log('what is in the data ', data);

        if (!data.IsSuccess) {
          // this.commonService.HideLoading();
          this.common.presentToastTop(data.Message);
        } else {
          this.common.presentToastTop('A new activation code has been sent to your email!');
        }

      },
      (error: Error) => {
        // this.commonService.HideLoading();
        this.common.presentToastTop(error.message);
      }
    );
  }

  async Remove() {
    // Confirm delete account

    const alert = await this.alertCtrl.create({
      header: 'Confirm delete account',
      message: 'Are you sure you want to permanently delete this account?',
      buttons: [
          {
              text: 'No',
              handler: () => {
                  console.log('Cancel clicked');
              }
          },
          {
              text: 'Yes',
              handler: () => {
                 this.DeleteAccount();
              }
          }
      ]
    });

    alert.present();
}

  DeleteAccount() {

    this.authService.deleteAccount().subscribe(
      (data) => {
        console.log('what is in the data ', data);

        if (!data.IsSuccess) {
          // this.commonService.HideLoading();
          this.common.presentToastTop(data.Message);
        } else {
          // Present toast to user and redirect to login screen
          this.common.presentToastTop('Your account has been deleted!');
          this.router.navigate(['login']);
        }

      },
      (error: Error) => {
        // this.commonService.HideLoading();
        this.common.presentToastTop(error.message);
      }
    );
  }

  LogOut() {
    this.router.navigate(['login']);
    // this.authService.logout();
  }
}
