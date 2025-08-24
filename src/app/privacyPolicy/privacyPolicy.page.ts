import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-privacyPolicy',
  templateUrl: 'privacyPolicy.page.html',
  styleUrls: ['privacyPolicy.page.scss']
})
export class PrivacyPolicyPage {

  constructor(private router: Router) {}

  Agree(val: number) {
    // this.navCtrl.pop();
    this.router.navigate(['login']);
  }

  goToPreviousPage() {
    this.router.navigate(['login']);
  }
}
