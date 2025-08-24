import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PersonService } from 'src/services/person/person.service';
import { PeopleListResponse } from 'src/models/people/PeopleListResponse';
import { CommonService } from 'src/services/CommonService';
import { PersonInfo } from 'src/models/people/personInfo';

@Component({
  selector: 'app-saintsList',
  templateUrl: 'saintsList.page.html',
  styleUrls: ['saintsList.page.scss']
})
export class SaintsListPage {
  public origSaintsList: PersonInfo[];
  public saintsList: PersonInfo[];
  public searchInput: string;
  public isGuest: boolean;

  constructor(private router: Router, private common: CommonService, private person: PersonService) {
    this.searchInput = '';
    this.isGuest = this.common.isGuest();
    this.getPeople(1, '', 1);
  }

  getPeople(isActive: number, searchKeyword: string, isSaint: number) {
    this.common.ShowLoading('Loading, please wait...');
    this.person.getPeople(isActive, searchKeyword, isSaint).subscribe(
      (data: PeopleListResponse) => {
        this.common.HideLoading();
        console.log('what is in the data ', data);
        if (data.IsSuccess) {
          this.origSaintsList = data.PeopleList;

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

  resetSaintsList() {
    this.saintsList = [];
          // tslint:disable-next-line: prefer-for-of
    for (let ctr = 0; ctr < this.origSaintsList.length; ctr ++) {
      const currPerson = this.origSaintsList[ctr];
      this.saintsList.push(currPerson);
    }

    this.saintsList.sort(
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
      this.resetSaintsList();
    } else {
      this.saintsList.splice(0);
      let currPerson: PersonInfo;
      // tslint:disable-next-line: prefer-for-of
      for (let ctr = 0; ctr < this.origSaintsList.length; ctr++) {
        currPerson = this.origSaintsList[ctr];
        if (currPerson.DisplayName.toLowerCase().includes(input.toLowerCase())) {
          this.saintsList.push(currPerson);
        }
      }
    }
  }
}
