import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Church } from 'src/models/church.model';
import { CommonService } from 'src/services/CommonService';
import { InAppBrowserOptions, InAppBrowser } from '@ionic-native/in-app-browser';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-donations',
  templateUrl: 'donations.page.html',
  styleUrls: ['donations.page.scss']
})
export class DonationsPage {
  // churchesList: Church[];
  // errorMessage: string;
  // defChurchID: string;
  // currentChurch: Church;

  constructor(private router: Router, private rest: CommonService) {
    this.GoToDonations();
    this.GoToMenuItems();
  }

  GoToMenuItems() {
    this.router.navigate(['tabs/tabMenu', 'MenuItems']);
  }


  GoToDonations() {
    let donationsUrl: string;
    donationsUrl = environment.donationURL;

    const options: InAppBrowserOptions = {
      zoom: 'no'
    };

    // Opening a URL and returning an InAppBrowserObject
    const browser = InAppBrowser.create(donationsUrl, '_system', options);

  }
}
