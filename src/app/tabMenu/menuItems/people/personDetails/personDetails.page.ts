import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PersonService } from 'src/services/person/person.service';
import { CommonService } from 'src/services/CommonService';
import { RegResponse, UserInfo } from 'src/models/regResponse';

@Component({
  selector: 'app-personDetails',
  templateUrl: 'personDetails.page.html',
  styleUrls: ['personDetails.page.scss']
})
export class PersonDetailsPage {
  private currPage: string;
  private personId: string;
  public displayName: string;
  public picUrl: string;
  public isSaint: boolean;

  public personDetails: UserInfo;

  constructor(private router: Router, private route: ActivatedRoute, private common: CommonService, private person: PersonService) {

    // Get Source Page
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currPage = this.router.getCurrentNavigation().extras.state.SrcPage;
        this.personId = this.router.getCurrentNavigation().extras.state.PersonId;
        this.displayName = this.router.getCurrentNavigation().extras.state.DisplayName;
        this.picUrl = this.router.getCurrentNavigation().extras.state.PicUrl;
        this.isSaint = this.router.getCurrentNavigation().extras.state.IsSaint;

        this.getPersonDetails(this.personId);
      }
    });
  }

  getPersonDetails(personId: string) {
    this.common.ShowLoading('Loading, please wait...');
    this.person.getPersonDetails(personId, this.isSaint).subscribe(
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
    this.router.navigate(['tabs/tabMenu', this.currPage]);
  }
}
