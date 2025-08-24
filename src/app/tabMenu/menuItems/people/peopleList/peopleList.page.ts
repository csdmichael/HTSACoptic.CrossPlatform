import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PersonService } from 'src/services/person/person.service';
import { PeopleListResponse } from 'src/models/people/peopleListResponse';
import { CommonService } from 'src/services/CommonService';
import { PersonInfo } from 'src/models/people/personInfo';

@Component({
  selector: 'app-peopleList',
  templateUrl: 'peopleList.page.html',
  styleUrls: ['peopleList.page.scss']
})
export class PeopleListPage {
  public origPeopleList: PersonInfo[];
  public peopleList: PersonInfo[];
  public statusTab: number;
  public searchInput: string;
  public isGuest: boolean;

  constructor(private router: Router, private common: CommonService, private person: PersonService) {
    this.statusTab = 1;
    this.searchInput = '';
    this.isGuest = this.common.isGuest();
    this.getPeople(this.statusTab, '');
  }

  getPeople(isActive: number, searchKeyword: string) {
    this.common.ShowLoading('Loading, please wait...');
    this.person.getPeople(isActive, searchKeyword, 0).subscribe(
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
    this.peopleList = [];
          // tslint:disable-next-line: prefer-for-of
    for (let ctr = 0; ctr < this.origPeopleList.length; ctr ++) {
      const currPerson = this.origPeopleList[ctr];
      this.peopleList.push(currPerson);
    }

    this.peopleList.sort(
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
      this.peopleList.splice(0);
      let currPerson: PersonInfo;
      // tslint:disable-next-line: prefer-for-of
      for (let ctr = 0; ctr < this.origPeopleList.length; ctr++) {
        currPerson = this.origPeopleList[ctr];
        if (currPerson.DisplayName.toLowerCase().includes(input.toLowerCase())) {
          this.peopleList.push(currPerson);
        }
      }
    }
  }
}
