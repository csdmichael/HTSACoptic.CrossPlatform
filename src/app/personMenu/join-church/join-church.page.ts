import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { Church } from 'src/models/church.model';
import { ChurchService } from 'src/services/church/church.service';

@Component({
  selector: 'app-join-church',
  templateUrl: './join-church.page.html',
  styleUrls: ['./join-church.page.scss'],
})
export class JoinChurchPage {
  churchesList: Church[];
  errorMessage: string;
  defChurchID: string;
  currentChurch: Church;
  private currTab: string;

  constructor(private router: Router, private route: ActivatedRoute, private common: CommonService,
              private church: ChurchService) {
    this.defChurchID = this.common.getDefaultChurchId();
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currTab = this.router.getCurrentNavigation().extras.state.CurrTab;
      }
    });

    this.getChurchInfo();
  }

  goToPreviousPage() {
    this.router.navigate(['tabs', this.currTab]);
  }

  getChurchInfo() {
    this.common.ShowLoadingByTimer('Loading, please wait...', 2000);
    this.church.getChurchesMembership().subscribe(
      (data) => {
        console.log('what is in the data ', data);
        this.churchesList = data.PersonChurchesList;
        let ch: Church;
        for (ch of this.churchesList) {
          if (this.defChurchID === ch.ChurchID) {
            this.currentChurch = ch;
            break;
          }
        }
      },
      (error: Error) => {
        this.common.presentToastTop(error.message);
      }
    );
  }

  join(ch: Church) {
    // this.common.presentToastTop('Join called!');
    this.common.ShowLoadingByTimer('Loading, please wait...', 2000);
    this.church.joinChurch(ch.ChurchID).subscribe(
      (data) => {
        console.log('what is in the data ', data);
        if (data.success) {
          this.common.presentToastTop('Your request to join the church has been submmitted!');
          this.currentChurch.StatusID = 'PEND';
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
