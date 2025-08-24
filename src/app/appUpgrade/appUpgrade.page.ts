import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Platform } from '@ionic/angular';
import { CommonService } from 'src/services/CommonService';

@Component({
  selector: 'app-appUpgrade',
  templateUrl: 'appUpgrade.page.html',
  styleUrls: ['appUpgrade.page.scss']
})
export class AppUpgradePage {

  constructor(private router: Router, private platform: Platform, private common: CommonService) {}

  exit() {
    this.platform.backButton.subscribe(() => {
      console.log ('exit');
      // tslint:disable-next-line: no-string-literal
      navigator['app'].exitApp();
    });
  }

  upgradeApp() {
    this.common.goToAppStore();
  }
}
