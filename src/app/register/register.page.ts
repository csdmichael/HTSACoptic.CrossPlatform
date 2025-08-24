import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { User } from '../../models/user';
import { CommonService } from 'src/services/CommonService';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-register',
  templateUrl: 'register.page.html',
  styleUrls: ['register.page.scss']
})
export class RegisterPage {

  public currPlatform: string;

  constructor(
    private router: Router,
    private authService: AuthService,
    private commonService: CommonService
    ) {

      this.currPlatform = localStorage.getItem('CurrPlatform');
    }


  goToPreviousPage() {
    this.router.navigate(['login']);
  }

  register(form: any) {

    let newUser: User;
    newUser = form.value;

    // this.commonService.presentAlert('Registered User', JSON.stringify(newUser));

    // Validate Form
    // ----------------
    let errorMsg: string;
    errorMsg = '';

    if (newUser.password !== newUser.confirm) {
      errorMsg += 'Password must match confirm password!\r\n';
    }

    if (newUser.password.length < 8) {
      errorMsg += 'Password must be 8 characters or more!\r\n';
    }

    if (newUser.phone !== null && newUser.phone !== '' && newUser.phone.toString().length < 10) {
      errorMsg += 'Phone must be 10 digits or more!\r\n';
    }

    const currYear =  new Date().getFullYear();
    if (newUser.dobYear !== null && newUser.dobYear !== '' && (newUser.dobYear < '1900' || newUser.dobYear > currYear.toString())) {
      errorMsg += 'Invalid DOB Year!\r\n';
    }

    if (errorMsg !== '') {
      // this.commonService.HideLoading();
      this.commonService.presentToastTop(errorMsg);
      return;

    } else {
      newUser.platform = environment.platformInfo;
      this.commonService.ShowLoading('Validating Account Information...');
      this.authService.register(newUser).subscribe(
        (data) => {
          this.commonService.HideLoading();
          console.log('what is in the data ', data);

          if (!data.IsSuccess) {
            this.commonService.presentToastTop(data.Message);
          } else {
            this.commonService.presentToastTop('Account created successfully!');
            this.router.navigate(['activateAccount']);
          }

        },
        (error: Error) => {
          this.commonService.HideLoading();
          this.commonService.presentToastTop(error.message);
        }
      );
    }


  }

}
