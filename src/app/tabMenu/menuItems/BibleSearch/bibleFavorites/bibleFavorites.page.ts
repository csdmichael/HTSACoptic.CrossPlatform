import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FavVerse } from 'src/models/bible/FavVerse';
import { BibleService } from 'src/services/bible/bible.service';
import { CommonService } from 'src/services/CommonService';
import { PersonInfo } from 'src/models/people/personInfo';

@Component({
  selector: 'app-bibleFavorites',
  templateUrl: 'bibleFavorites.page.html',
  styleUrls: ['bibleFavorites.page.scss']
})
export class BibleFavoritesPage {
  public favVersesList: FavVerse[];
  public favsTab: string;
  public bibleLanguage: string;
  private peopleContainerRoot: string;

  constructor(private router: Router, private bible: BibleService, private common: CommonService) {
    this.bibleLanguage = this.bible.getLanguage();
    this.favVersesList = [];
    this.favsTab = 'M';
    this.peopleContainerRoot = this.common.getPeopleContainerRoot();
    this.getMyFavVerses();
  }

  getMyFavVerses() {
    this.common.ShowLoading('Loading, please wait...');
    this.bible.getMyFavVerses().subscribe(
      (data) => {
        console.log('Data: ', data);
        this.favVersesList = data.FavVersesList;
        this.common.HideLoading();
      },
      (error: Error) => {
        this.common.HideLoading();
        this.common.presentToastTop(error.message);
      }
    );
  }

  getAllFavVerses() {
    this.common.ShowLoading('Loading, please wait...');
    this.bible.geAllFavVerses().subscribe(
      (data) => {
        console.log('Data: ', data);
        this.favVersesList = data.FavVersesList;
        // tslint:disable-next-line: prefer-for-of
        for (let i = 0; i < this.favVersesList.length; i++) {
          this.favVersesList[i].PeopleList = this.getPeopleList(
            this.favVersesList[i].PersonIds,
            this.favVersesList[i].PersonPics,
            this.favVersesList[i].PersonDisplayNames
          );
        }
        this.common.HideLoading();
      },
      (error: Error) => {
        this.common.HideLoading();
        this.common.presentToastTop(error.message);
      }
    );
  }

  public getPeopleList(personIds: string, personPics: string, personDisplayNames: string): PersonInfo[] {
    let peopleList: PersonInfo[];
    peopleList = [];

    let personIdsList: string[];
    let personPicsList: string[];
    let personDisplayNamesList: string[];

    personIdsList = personIds.split(',');
    personPicsList = personPics.split(',');
    personDisplayNamesList = personDisplayNames.split(',');

    let newPerson: PersonInfo;
    // tslint:disable-next-line: prefer-for-of
    for (let ctr = 0; ctr < personIdsList.length; ctr++) {
      newPerson = new PersonInfo();
      newPerson.PersonId = personIdsList[ctr];
      newPerson.PictureName = personPicsList[ctr];
      newPerson.HasPic = (newPerson.PictureName === null || newPerson.PictureName.trim() === '') ? 0 : 1;
      newPerson.DisplayName = personDisplayNamesList[ctr];
      newPerson.setInitials();
      newPerson.PictureUrl = this.peopleContainerRoot + '/' + newPerson.PictureName;
      peopleList.push(newPerson);
    }

    return peopleList;
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/tabMenu', 'BiblePage']);
  }
}
