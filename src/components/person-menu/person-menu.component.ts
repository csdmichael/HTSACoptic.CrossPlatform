import { Component,  Input, NgModule } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { ChurchService } from 'src/services/church/church.service';
import { CommonService } from 'src/services/CommonService';
import { Church } from 'src/models/church.model';
import { PeopleListResponse } from 'src/models/people/peopleListResponse';

@Component({
  selector: 'app-person-menu',
  templateUrl: './person-menu.component.html',
  styleUrls: ['./person-menu.component.scss'],
})
export class PersonMenuComponent {
  @Input() srcPage: string;
  peopleContainerRoot: string;
  public personAvatarUrl: string;
  public hasPic: boolean;
  // public personInitials: string;
  public expandCollapseIcon: string;
  private arrowCollapsed = 'ios-arrow-down';
  private defChurchID: string;
  public isGuest: boolean;

  constructor(private router: Router, private church: ChurchService, private common: CommonService) {
    this.peopleContainerRoot = localStorage.getItem('PeopleContainer');
    this.hasPic = (localStorage.getItem('hasPic') === 'true' ? true : false);

    if (this.hasPic) {
      this.personAvatarUrl = this.peopleContainerRoot + '/' + localStorage.getItem('picFileName');
    } else {
      this.personAvatarUrl = this.peopleContainerRoot + '/NA.jpg';
    }

    this.expandCollapseIcon = this.arrowCollapsed;

    if (localStorage.getItem('ACCESS_TOKEN') === null || localStorage.getItem('ACCESS_TOKEN') === undefined) {
      this.isGuest = true;
    } else {
      this.isGuest = false;
    }

    this.defChurchID = this.common.getDefaultChurchId();

    this.church.refreshChurchMembershipStatusIndicator(this.isGuest, this.defChurchID);
    this.church.refreshNumOfPendingChurchMembershipRequests(this.common.isAppAdmin(), this.common.isChurchAdmin(), this.defChurchID);
    // this.personInitials = this.person.getPersonInitials(localStorage.getItem('displayName'));
  }

  goToPersonMenu() {
    const navigationExtras: NavigationExtras = {
      state: {
        CurrTab: this.srcPage
      }
    };
    this.router.navigate(['tabs', 'personMenu'], navigationExtras);
  }

  goToPreviousPage() {
    this.router.navigate(['login']);
  }
}
