import { Component } from '@angular/core';
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
import { AuthService } from 'src/services/auth/auth.service';
import { AlertController } from '@ionic/angular';
import { CommonService } from 'src/services/CommonService';
import { ChurchService } from 'src/services/church/church.service';

@Component({
  selector: 'app-personMenu',
  templateUrl: 'personMenu.page.html',
  styleUrls: ['personMenu.page.scss']
})
export class PersonMenuPage {
  public personDisplayName: string;
  private currTab: string;
  peopleContainerRoot: string;

  public personAvatarUrl: string;
  public adminArrowIcon: string;
  public profileArrowIcon: string;
  public showAdminItems: boolean;
  public showProfileItems: boolean;
  public hasPic: boolean;
  private navigationExtras: NavigationExtras;

  private arrowExpanded = 'ios-arrow-up';
  private arrowCollapsed = 'ios-arrow-down';
  public isChurchAdmin: boolean;
  public isAppAdmin: boolean;
  public joinIndicator: string;
  public joinRequestsCount: string;

  constructor(private router: Router, private route: ActivatedRoute, private auth: AuthService, private alertCtrl: AlertController,
              private common: CommonService, private church: ChurchService) {
    this.personDisplayName = localStorage.getItem('displayName');

    this.peopleContainerRoot = localStorage.getItem('PeopleContainer');

    this.personAvatarUrl = this.peopleContainerRoot + '/NA.jpg';

    this.adminArrowIcon = this.arrowExpanded;
    this.showAdminItems = true;

    this.profileArrowIcon = this.arrowExpanded;
    this.showProfileItems = true;

    this.hasPic = (localStorage.getItem('hasPic') === 'true' ? true : false);

    this.isAppAdmin = common.isAppAdmin();
    this.isChurchAdmin = common.isChurchAdmin();

    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currTab = this.router.getCurrentNavigation().extras.state.CurrTab;

        this.navigationExtras = {
          state: {
            CurrTab: 'personMenu'
          }
        };
      }
    });
  }

  ionViewWillEnter() {
    this.church.refreshChurchMembershipStatusIndicator(this.common.isGuest(), this.common.getDefaultChurchId());
    this.church.refreshNumOfPendingChurchMembershipRequests(this.common.isAppAdmin(),
                                                            this.common.isChurchAdmin(), this.common.getDefaultChurchId());
    this.joinIndicator = localStorage.getItem('JoinIndicator');

    if (this.isAppAdmin || this.isChurchAdmin) {
      this.joinRequestsCount = localStorage.getItem('JoinRequestsCount');
    }
  }

  goToPreviousPage() {
    this.router.navigate(['tabs', this.currTab]);
  }

  async logOutCheck() {
    const alert = await this.alertCtrl.create({
      header: 'Confirm Log Out',
      message: 'Are you sure you want to log out?',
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
                 this.logOut();
              }
          }
      ]
    });

    alert.present();
  }

  logOut() {
    this.router.navigate(['login']);
    this.auth.logout();
  }

  expandAdmin() {
    if (this.adminArrowIcon === this.arrowCollapsed) {
      this.adminArrowIcon = this.arrowExpanded;
      this.showAdminItems = true;
    } else if (this.adminArrowIcon === this.arrowExpanded) {
      this.adminArrowIcon = this.arrowCollapsed;
      this.showAdminItems = false;
    }
  }

  expandProfile() {
    if (this.profileArrowIcon === this.arrowCollapsed) {
      this.profileArrowIcon = this.arrowExpanded;
      this.showProfileItems = true;
    } else if (this.profileArrowIcon === this.arrowExpanded) {
      this.profileArrowIcon = this.arrowCollapsed;
      this.showProfileItems = false;
    }
  }

  profileInfo() {
    // this.common.presentAlert('profile Info', '....');
    this.router.navigate(['tabs/personMenu', 'ProfileInfo'], this.navigationExtras);
  }

  profilePhoto() {
    // this.common.presentAlert('profile Photo', '....');
    this.router.navigate(['tabs/personMenu', 'ProfilePhoto'], this.navigationExtras);
  }

  changePassword() {
    // this.common.presentAlert('change Password', '....');
    this.router.navigate(['tabs/personMenu', 'ChangePassword'], this.navigationExtras);
  }

  privacySettings() {
    // this.common.presentAlert('privacy Settings', '....');
    this.router.navigate(['tabs/personMenu', 'PrivacySettings'], this.navigationExtras);
  }

  joinChurch() {
    // this.common.presentAlert('join Church', '....');
    this.router.navigate(['tabs/personMenu', 'JoinChurch'], this.navigationExtras);
  }

  joinReuests() {
    // this.common.presentAlert('join Reuests', '....');
    this.router.navigate(['tabs/personMenu', 'JoinRequests'], this.navigationExtras);
  }
}
