import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { PersonService } from 'src/services/person/person.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.page.html',
  styleUrls: ['./change-password.page.scss'],
})
export class ChangePasswordPage {

  private currTab: string;

  public oldPassword: string;
  public newPassword: string;
  public confirmPassword: string;


  constructor(private router: Router, private route: ActivatedRoute, private common: CommonService, private person: PersonService) {
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currTab = this.router.getCurrentNavigation().extras.state.CurrTab;
      }
    });

    this.oldPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
  }

  save() {
    // this.navCtrl.pop();
    if (this.oldPassword === null || this.oldPassword === undefined || this.oldPassword.toString().length < 1) {
      this.common.presentToastTop('Enter Old Password!');
    } else if (this.newPassword === null || this.newPassword === undefined || this.newPassword.toString().length < 1) {
      this.common.presentToastTop('Enter New Password!');
    } else if (this.confirmPassword === null || this.confirmPassword === undefined || this.confirmPassword.toString().length < 1) {
      this.common.presentToastTop('Enter Confirm New Password!');
    } else if (this.oldPassword.toString().length < 8 || this.newPassword.toString().length < 8 
    || this.confirmPassword.toString().length < 8) {
this.common.presentToastTop('Passwords should be 8 characters or more!');
    } else if (this.confirmPassword !== this.newPassword) {
      this.common.presentToastTop('New Password and Confirm new Password does not match!');
    } else {
      this.person.changePassword(this.oldPassword, this.newPassword).subscribe(
        (data) => {
          console.log('what is in the data ', data);

          if (!data.IsSuccess) {
            // this.commonService.HideLoading();
            this.common.presentToastTop(data.Message);
          } else {
            this.common.presentToastTop('Your password has been changed.');
            this.router.navigate(['tabs', this.currTab]);
          }
        },
        (error: Error) => {
          // this.commonService.HideLoading();
          this.common.presentToastTop(error.message);
        }
      );
    }
  }

  goToPreviousPage() {
    this.router.navigate(['tabs', this.currTab]);
  }

}
