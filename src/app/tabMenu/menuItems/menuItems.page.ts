import { Component } from '@angular/core';
import { Module } from 'src/models/module.model';
import { Router } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { AuthService } from 'src/services/auth/auth.service';

@Component({
  selector: 'app-menuItems',
  templateUrl: 'menuItems.page.html',
  styleUrls: ['menuItems.page.scss']
})
export class MenuItemsPage {

  public imagesRoot: string;
  public origGeneralModules: Module[];
  public generalModules: Module[];
  public origMemberModules: Module[];
  public memberModules: Module[];
  // public oChModules: Module[];
  public isGuest: boolean;
  public menuTab: string;
  private isAppAdmin: boolean;
  private isChurchAdmin: boolean;
  public showTabs: boolean;

  constructor(/*public navCtrl: NavController*/ public router: Router, public common: CommonService, private authService: AuthService) {

    while (!this.imagesRoot) {
      // this.rest.initLocalStorage();
      this.imagesRoot = localStorage.getItem('ImagesFolder');
    }
    this.isGuest = this.common.isGuest();
    this.menuTab = 'General';
    this.isAppAdmin = this.common.isAppAdmin();
    this.isChurchAdmin = this.common.isChurchAdmin();
    this.LoadGeneralModules();
    this.LoadMemberModules();

  }

  async LoadGeneralModules() {
    this.origGeneralModules = this.common.getGeneralModules().ModulesList;
    this.generalModules = [];
    // tslint:disable-next-line: prefer-for-of
    for (let ctr = 0; ctr < this.origGeneralModules.length; ctr++) {
      if ((this.origGeneralModules[ctr].isForChurchAdmin && !(this.isAppAdmin  || this.isChurchAdmin)) ||
      (this.origGeneralModules[ctr].isForAppAdmin && !this.isAppAdmin)) {
        // Skip if Module is accessible by App Admin & logged In User is not App Admin
      } else {
        this.generalModules.push(this.origGeneralModules[ctr]);
      }
    }

  }

  async LoadMemberModules() {
    this.origMemberModules = this.common.getMemberModules().ModulesList;
    this.memberModules = [];
    // tslint:disable-next-line: prefer-for-of
    for (let ctr = 0; ctr < this.origMemberModules.length; ctr++) {
      if ((this.origMemberModules[ctr].isForChurchAdmin && !(this.isAppAdmin  || this.isChurchAdmin)) ||
          (this.origMemberModules[ctr].isForAppAdmin && !this.isAppAdmin)) {
        // Skip if Module is accessible by App Admin & logged In User is not App Admin
      } else {
        this.memberModules.push(this.origMemberModules[ctr]);
      }
    }
    if (this.memberModules.length < 1) {
      this.showTabs = false;
    } else {
      this.showTabs = true;
    }
  }

  goToOtherPage(targetPage: string, moduleName: string) {
    // push another page onto the history stack
    // causing the nav controller to animate the new page in
    // this.navCtrl.push(targetPage, { Module: moduleName });
    this.router.navigate(['tabs/tabMenu', targetPage]);
  }

}
