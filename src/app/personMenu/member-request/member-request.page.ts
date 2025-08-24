import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PersonService } from 'src/services/person/person.service';
import { CommonService } from 'src/services/CommonService';
import { RegResponse, UserInfo } from 'src/models/regResponse';
import { ChurchService } from 'src/services/church/church.service';

@Component({
  selector: 'app-member-request',
  templateUrl: 'member-request.page.html',
  styleUrls: ['member-request.page.scss']
})
export class MemberRequestPage {
  private currPage: string;
  private personId: string;
  public displayName: string;
  public picUrl: string;
  private defChurch: string;

  public personDetails: UserInfo;

  constructor(private router: Router, private route: ActivatedRoute, private common: CommonService,
              private person: PersonService, private church: ChurchService) {

    this.defChurch = this.common.getDefaultChurchId();
    // Get Source Page
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currPage = this.router.getCurrentNavigation().extras.state.SrcPage;
        this.personId = this.router.getCurrentNavigation().extras.state.PersonId;
        this.displayName = this.router.getCurrentNavigation().extras.state.DisplayName;
        this.picUrl = this.router.getCurrentNavigation().extras.state.PicUrl;

        this.getPersonDetails(this.personId);
      }
    });
  }

  getPersonDetails(personId: string) {
    this.common.ShowLoading('Loading, please wait...');
    this.person.getPersonDetails(personId, false).subscribe(
      (data: RegResponse) => {
        if (data.IsSuccess) {
          this.personDetails = data.user;
        } else {
          this.common.presentToastTop(data.Message);
        }
        this.common.HideLoading();
      },
      (error: Error) => {
        this.common.HideLoading();
        this.common.presentToastTop(error.message);
      }
    );
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/personMenu', this.currPage]);
  }

  GetDisplayName(): string {
    return this.personDetails.FirstName + ' ' + this.personDetails.LastName;
  }

  Approve() {

    this.common.ShowLoadingByTimer('Loading, please wait...', 2000);
    this.church.approveMember(this.defChurch, this.personId, this.personDetails.Email, this.GetDisplayName()).subscribe(
      (data) => {
        console.log('what is in the data ', data);
        if (data.success) {
          this.common.presentToastTop('Membership Request approved!');
          this.church.refreshNumOfPendingChurchMembershipRequests(this.common.isAppAdmin(), this.common.isChurchAdmin(), this.defChurch);
          this.goToPreviousPage();
        } else {
          this.common.presentToastTop(data.value);
        }
      },
      (error: Error) => {
        this.common.presentToastTop(error.message);
      }
    );

  }

  Reject() {
    this.common.ShowLoadingByTimer('Loading, please wait...', 2000);
    this.church.rejectMember(this.defChurch, this.personId, this.personDetails.Email, this.GetDisplayName()).subscribe(
      (data) => {
        console.log('what is in the data ', data);
        if (data.success) {
          this.common.presentToastTop('Membership Request rejected!');
          this.church.refreshNumOfPendingChurchMembershipRequests(this.common.isAppAdmin(), this.common.isChurchAdmin(), this.defChurch);
          this.goToPreviousPage();
        } else {
          this.common.presentToastTop(data.value);
        }
      },
      (error: Error) => {
        this.common.presentToastTop(error.message);
      }
    );
  }
}
