import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Church } from 'src/models/church.model';
import { CommonService } from 'src/services/CommonService';
import { ChurchService } from 'src/services/church/church.service';

@Component({
  selector: 'app-churchInfo',
  templateUrl: 'churchInfo.page.html',
  styleUrls: ['churchInfo.page.scss']
})
export class ChurchInfoPage {
  churchesList: Church[];
  errorMessage: string;
  defChurchID: string;
  currentChurch: Church;

  constructor(private router: Router, private common: CommonService, private church: ChurchService) {
    this.getChurchInfo();
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/tabMenu', 'MenuItems']);
  }


  getChurchInfo()
    {
      this.defChurchID = this.common.getDefaultChurchId();
      this.common.ShowLoadingByTimer('Loading, please wait...', 2000);
      this.church.getChurches().subscribe(
        (data) => {
          console.log('what is in the data ', data);
          this.churchesList = data.ChurchesList;
          for (const ch of this.churchesList) {
            if (this.defChurchID === ch.ChurchID)
            {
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
}
