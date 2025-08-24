import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { User } from 'src/models/user';
import { PersonService } from 'src/services/person/person.service';
import { CommonService } from 'src/services/CommonService';
import { UserInfo, RegResponse } from 'src/models/regResponse';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-profile-info',
  templateUrl: './profile-info.page.html',
  styleUrls: ['./profile-info.page.scss'],
})
export class ProfileInfoPage {

  private currTab: string;
  public user: any;

  constructor(private router: Router, private route: ActivatedRoute, private person: PersonService, private common: CommonService) {
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currTab = this.router.getCurrentNavigation().extras.state.CurrTab;
      }
    });

    // this.user = new User();
    this.person.getUserDetails().subscribe(
      (data: any) => {
        console.log('what is in the data ', data);

        this.user = data.user;
      },
      (error: Error) => {
        // this.commonService.HideLoading();
        this.common.presentToastTop(error.message);
      }
    );
  }

  goToPreviousPage() {
    this.router.navigate(['tabs', this.currTab]);
  }

  update(form: any) {
    let updatedUser: User;
    updatedUser = form.value;
    updatedUser.email = localStorage.getItem('email');

    // this.commonService.presentAlert('Registered User', JSON.stringify(updatedUser));

    // Validate Form
    // ----------------
    let errorMsg: string;
    errorMsg = '';

    if (updatedUser.phone !== null && updatedUser.phone !== '' && updatedUser.phone.toString().length < 10) {
      errorMsg += 'Phone must be 10 digits or more!\r\n';
    }

    const currYear =  new Date().getFullYear();
    if (updatedUser.dobYear !== null && updatedUser.dobYear !== '' && (updatedUser.dobYear < '1900'
    || updatedUser.dobYear > currYear.toString())) {
      errorMsg += 'Invalid DOB Year!\r\n';
    }

    if (errorMsg !== '') {
      // this.commonService.HideLoading();
      this.common.presentToastTop(errorMsg);
      return;

    } else {
      this.common.ShowLoading('Updating Account Information...');
      updatedUser.platform = environment.platformInfo;
      this.person.update(updatedUser).subscribe(
        (data: any) => {
          console.log('what is in the data ', data);

          if (!data.Result.IsSuccess) {
            // this.commonService.HideLoading();
            this.common.presentToastTop(data.Message);
          } else {
            // this.commonService.HideLoading();
            this.common.presentToastTop('Your information has been updated successfully!');
          }
          this.common.HideLoading();
        },
        (error: Error) => {
          // this.commonService.HideLoading();
          this.common.presentToastTop(error.message);
          this.common.HideLoading();
        }
      );
    }
  }

}
