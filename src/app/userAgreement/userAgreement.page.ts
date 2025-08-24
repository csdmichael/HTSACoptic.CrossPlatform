import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/services/auth/auth.service';

@Component({
  selector: 'app-userAgreement',
  templateUrl: 'userAgreement.page.html',
  styleUrls: ['userAgreement.page.scss']
})
export class UserAgreementPage {

  constructor(private router: Router, private authService: AuthService) {}

  Agree(val: number)
  {
    // this.navCtrl.pop();
    this.router.navigate(['login']);
  }

  LogOut() {
    this.router.navigate(['login']);
    this.authService.logout();
  }
}
