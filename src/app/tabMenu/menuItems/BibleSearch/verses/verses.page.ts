import { Component } from '@angular/core';
import { CommonService } from 'src/services/CommonService';
import { BibleObj } from 'src/models/bible/bibleObj.model';
import { ActivatedRoute, Router } from '@angular/router';
import { BibleService } from 'src/services/bible/bible.service';
import { BibleHierarchy } from 'src/models/bible/bibleHierarchy';
import { FavVerse } from 'src/models/bible/FavVerse';

@Component({
  selector: 'app-verses',
  templateUrl: 'verses.page.html',
  styleUrls: ['verses.page.scss']
})
export class VersesPage {
  imagesRoot: string;
  errorMessage: string;
  filteredCount: number;

  verses: BibleObj[];
  currChapter: BibleObj;
  currKeyword: string;
  public bibleLanguage: string;
  public bibleSearchMode: string;
  public bibleSearchProcessing: string;
  public isGuest: boolean;
  private favVersesList: FavVerse[];

  ionViewWillEnter() {
    this.bibleLanguage = this.bible.getLanguage();
    this.bibleSearchMode = this.bible.getSearchMode();
    this.bibleSearchProcessing = this.bible.getSearchProcessing();
    // console.log('Bible Language', this.bibleLanguage);
  }

  constructor(private commonService: CommonService, private bible: BibleService, private route: ActivatedRoute, private router: Router) {
    this.imagesRoot = localStorage.getItem('ImagesFolder');
    this.currKeyword = '';

    this.isGuest = this.commonService.isGuest();

    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currChapter = this.router.getCurrentNavigation().extras.state.SelChapter;
        this.currKeyword = this.router.getCurrentNavigation().extras.state.Keyword;
      }
      this.getVerses(this.currKeyword);
    });

  }

  onChangeSearch(val: string) {
    console.log(val);
    if (val) {
      val = val;
      // val = val.toLowerCase();
    } else {
      val = '';
    }
    this.currKeyword = val;

    if (this.currKeyword === '') {
      this.getVerses(this.currKeyword);
    }
  }

  Search()
  {
    this.getVerses(this.currKeyword);
  }

  getVerses(kw: string) {
    if (this.bible.getSearchProcessing() === 'd') {
      this.bible.getCopyOfBibleJSON().subscribe(
        (bibleData: BibleHierarchy) => {
          this.verses = this.bible.getBibleVersesOnDevice(bibleData, kw, this.currChapter.BookID, this.currChapter.ChapterNum);
          this.filteredCount = this.verses.length;
          this.markFavVerses();
        }
      );
    } else {
      this.filteredCount = 0;
      // this.commonService.ShowLoadingByTimer('Loading, please wait...', 2000);
      this.commonService.ShowLoading('Loading, please wait...');
      this.bible.getBibleVerses(kw, this.currChapter.BookID, this.currChapter.ChapterNum).subscribe(
        (data) => {
          console.log('what is in the data ', data);
          this.verses = data.BibleObjsList;
          this.filteredCount = this.verses.length;
          this.markFavVerses();
          this.commonService.HideLoading();
        },
        (error) => {
          this.errorMessage = error as any;
          this.commonService.HideLoading();
        }
      );
    }
  }

  markFavVerses() {
    if (!this.isGuest) {
      this.bible.getMyFavVerses().subscribe(
        (data) => {
          console.log('Data: ', data);
          this.favVersesList = data.FavVersesList;
          let currFavVerse: FavVerse;
          // tslint:disable-next-line: prefer-for-of
          for (let i = 0; i < this.favVersesList.length; i++) {
            currFavVerse = this.favVersesList[i];
            if (currFavVerse.BookName === this.currChapter.BookName && currFavVerse.ChapterNum === this.currChapter.ChapterNum) {
              // tslint:disable-next-line: prefer-for-of
              for (let j = 0; j < this.verses.length; j++) {
                if (currFavVerse.VerseID === this.verses[j].VerseID) {
                  this.verses[j].IsFavVerse = true;
                }
              }
            }
          }
        }
      );
    }
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/tabMenu', 'BookChaptersPage']);
  }

  goToSettings() {
    this.router.navigate(['tabs/tabMenu', 'BibleSettingsPage']);
  }

  goToFavorites() {
    this.router.navigate(['tabs/tabMenu', 'BibleFavoritesPage']);
  }

  addToFavs(v: BibleObj) {
    v.IsFavVerse = true;
    this.bible.addVerseToFavorites(v.VerseID).subscribe(
      (data) => {
        console.log('Data: ', data);
        if (data.IsSuccess) {
          this.commonService.presentToastTop('Verse has been added to your favorites!');
        } else {
          this.commonService.presentToastTop(data.Message);
          v.IsFavVerse = false;
        }
      },
      (error: Error) => {
        this.commonService.presentToastTop(error.message);
        v.IsFavVerse = false;
      }
    );
  }

  deleteFromFavs(v: BibleObj) {
    v.IsFavVerse = false;
    this.bible.removeVerseFromFavorites(v.VerseID).subscribe(
      (data) => {
        console.log('Data: ', data);
        if (data.IsSuccess) {
          this.commonService.presentToastTop('Verse has been removed from your favorites!');
        } else {
          this.commonService.presentToastTop(data.Message);
          v.IsFavVerse = true;
        }
      },
      (error: Error) => {
        this.commonService.presentToastTop(error.message);
        v.IsFavVerse = true;
      }
    );
  }
}
