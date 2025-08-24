import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-privacy-settings',
  templateUrl: './privacy-settings.page.html',
  styleUrls: ['./privacy-settings.page.scss'],
})
export class PrivacySettingsPage {

  private currTab: string;
  constructor(private router: Router, private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currTab = this.router.getCurrentNavigation().extras.state.CurrTab;
      }
    });
  }

  goToPreviousPage() {
    this.router.navigate(['tabs', this.currTab]);
  }


}
