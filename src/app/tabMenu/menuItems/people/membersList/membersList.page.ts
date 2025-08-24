import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PersonService } from 'src/services/person/person.service';
import { PeopleListResponse } from 'src/models/people/peopleListResponse';
import { CommonService } from 'src/services/CommonService';
import { PersonInfo } from 'src/models/people/personInfo';
import { ChurchService } from 'src/services/church/church.service';

@Component({
  selector: 'app-membersList',
  templateUrl: 'membersList.page.html',
  styleUrls: ['membersList.page.scss']
})
export class MembersListPage {
  public origPeopleList: PersonInfo[];
  public membersList: PersonInfo[];
  public searchInput: string;
  private defChurch: string;

  constructor(private router: Router, private common: CommonService, private church: ChurchService) {
    this.defChurch = this.common.getDefaultChurchId();
    this.searchInput = '';
    this.getMembers();
  }

  getMembers() {
    this.common.ShowLoading('Loading, please wait...');
    this.church.getMembers(this.defChurch).subscribe(
      (data: PeopleListResponse) => {
        this.common.HideLoading();
        console.log('what is in the data ', data);
        if (data.IsSuccess) {
          this.origPeopleList = data.PeopleList;

          this.onSearchInput(this.searchInput);
        } else {
          this.common.presentToastTop(data.Message);
        }
      },
      (error: Error) => {
        this.common.HideLoading();
        this.common.presentToastTop(error.message);
      }
    );
  }

  resetPeopleList() {
    this.membersList = [];
          // tslint:disable-next-line: prefer-for-of
    for (let ctr = 0; ctr < this.origPeopleList.length; ctr ++) {
      const currPerson = this.origPeopleList[ctr];
      this.membersList.push(currPerson);
    }

    this.membersList.sort(
      (a, b) => a.DisplayName.localeCompare(b.DisplayName)
    );
  }

  goToPreviousPage() {
    this.router.navigate(['tabs', 'tabMenu']);
  }

  onSearchInput(input: string) {
    console.log('Search Input: ' + input);
    this.searchInput = input;

    if (input === '') {
      this.resetPeopleList();
    } else {
      this.membersList.splice(0);
      let currPerson: PersonInfo;
      // tslint:disable-next-line: prefer-for-of
      for (let ctr = 0; ctr < this.origPeopleList.length; ctr++) {
        currPerson = this.origPeopleList[ctr];
        if (currPerson.DisplayName.toLowerCase().includes(input.toLowerCase())) {
          this.membersList.push(currPerson);
        }
      }
    }
  }
}
