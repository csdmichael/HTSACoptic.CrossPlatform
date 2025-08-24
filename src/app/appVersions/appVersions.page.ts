import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { AppVersionFeature } from 'src/models/app/appVersionFeature';
import { AppFeature } from 'src/models/app/appFeature';
import { AppVersion } from 'src/models/app/appVersion';

@Component({
  selector: 'app-appVersions',
  templateUrl: 'appVersions.page.html',
  styleUrls: ['appVersions.page.scss']
})
export class AppVersionsPage {
  public appVersionFeatureList: AppVersionFeature[];
  public appVersionsList: AppVersion[];

  private arrowExpanded = 'ios-arrow-up';
  private arrowCollapsed = 'ios-arrow-down';

  constructor(private router: Router, private common: CommonService, private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.appVersionFeatureList = this.router.getCurrentNavigation().extras.state.AppVersionsFeatures;
      }
      this.getAppVersions();
    });
  }

  getAppVersions() {
    let prevVersion = '';
    let currVersion = '';
    let currAppVersionFeature: AppVersionFeature;
    let currAppVersion: AppVersion;
    let currAppFeature: AppFeature;

    this.appVersionsList = [];

    // tslint:disable-next-line: prefer-for-of
    for (let ctr = 0; ctr < this.appVersionFeatureList.length; ctr++) {
      currAppVersionFeature = this.appVersionFeatureList[ctr];
      currVersion = currAppVersionFeature.VersionId;
      if (currVersion !== prevVersion) {
        currAppVersion = new AppVersion();

        currAppVersion.VersionId = currAppVersionFeature.VersionId;
        currAppVersion.ReleaseDate = currAppVersionFeature.ReleaseDate.split(' ')[0];
        currAppVersion.UpgradeAction = currAppVersionFeature.UpgradeAction;
        currAppVersion.IsLatest = currAppVersionFeature.IsLatest;

        if (currAppVersion.IsLatest === 1) {
          currAppVersion.IsExpanded = true;
          currAppVersion.ArrowIcon = this.arrowExpanded;
        } else {
          currAppVersion.IsExpanded = false;
          currAppVersion.ArrowIcon = this.arrowCollapsed;
        }

        this.appVersionsList.push(currAppVersion);

        prevVersion = currVersion;
      }
      currAppFeature = new AppFeature();
      currAppFeature.FeatureId = currAppVersionFeature.FeatureId;
      currAppFeature.Title = currAppVersionFeature.Title;
      currAppFeature.Description = currAppVersionFeature.Description;

      currAppVersion.Features.push(currAppFeature);
    }
  }

  goToPreviousPage() {
    this.router.navigate(['login']);
  }

  expandCollapse(appVer: AppVersion){
    if (appVer.ArrowIcon === this.arrowCollapsed) {
      appVer.ArrowIcon = this.arrowExpanded;
      appVer.IsExpanded = true;
    } else if (appVer.ArrowIcon === this.arrowExpanded) {
      appVer.ArrowIcon = this.arrowCollapsed;
      appVer.IsExpanded = false;
    }
  }
}
