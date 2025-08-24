import { Component,  Input, NgModule } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { PersonInfo } from 'src/models/people/personInfo';
import { CommonService } from 'src/services/CommonService';

@Component({
  selector: 'app-people-list',
  templateUrl: './people-list.component.html',
  styleUrls: ['./people-list.component.scss'],
})
export class PeopleListComponent {
  @Input() srcPage: string;
  @Input() destPage: string;
  @Input() destPageBaseRouter: string;
  @Input() peopleList: PersonInfo[];
  @Input() isSaint: boolean;

  private peopleContainerRoot: string;

  constructor(private router: Router, private common: CommonService) {
    this.peopleContainerRoot = this.common.getPeopleContainerRoot();

  }

  getPictureUrl(picName: string, hasPic: number): string {
    let picUrl: string;

    if (hasPic === 1) {
      picUrl = this.peopleContainerRoot + '/' + picName.toLowerCase();
    } else {
      picUrl = this.peopleContainerRoot + '/NA.jpg';
    }
    return picUrl;
  }

  goToPersonDetails(per: PersonInfo) {
    const navigationExtras: NavigationExtras = {
      state: {
        SrcPage: this.srcPage,
        PersonId: per.PersonId,
        DisplayName: per.DisplayName,
        PicUrl: this.getPictureUrl(per.PictureName, per.HasPic),
        IsSaint: this.isSaint
      }
    };
    this.router.navigate([this.destPageBaseRouter, this.destPage], navigationExtras);
  }

}
