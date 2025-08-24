import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PeopleListResponse } from 'src/models/people/peopleListResponse';
import { PersonInfo } from 'src/models/people/personInfo';
import { ChurchService } from 'src/services/church/church.service';
import { CommonService } from 'src/services/CommonService';

@Component({
  selector: 'app-join-requests',
  templateUrl: './join-requests.page.html',
  styleUrls: ['./join-requests.page.scss'],
})
export class JoinRequestsPage {
  public peopleList: PersonInfo[];
  private currTab: string;
  private defChurch: string;
  constructor(private router: Router, private route: ActivatedRoute, private common: CommonService, private church: ChurchService) {
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currTab = this.router.getCurrentNavigation().extras.state.CurrTab;
      }
    });

    this.defChurch = this.common.getDefaultChurchId();
    // this.getMembersRequests();
  }

  ionViewWillEnter() {
    this.getMembersRequests();
  }

  getMembersRequests() {
    this.common.ShowLoading('Loading, please wait...');
    this.peopleList = [];
    this.church.getMembersRequests(this.defChurch).subscribe(
      (data: PeopleListResponse) => {
        this.common.HideLoading();
        console.log('what is in the data ', data);
        if (data.IsSuccess) {
          this.peopleList = data.PeopleList;
        } else {
          // this.common.presentToastTop(data.Message);
        }
      },
      (error: Error) => {
        this.common.HideLoading();
        // this.common.presentToastTop(error.message);
      }
    );
  }

  goToPreviousPage() {
    this.router.navigate(['tabs', this.currTab]);
  }


}
