import { Component } from '@angular/core';
import { CommonService } from 'src/services/CommonService';
import { BibleObj } from 'src/models/bible/bibleObj.model';
import { Router, NavigationExtras } from '@angular/router';
import { BibleService } from 'src/services/bible/bible.service';
import { BibleHierarchy } from 'src/models/bible/bibleHierarchy';

@Component({
  selector: 'app-bible',
  templateUrl: 'bible.page.html',
  styleUrls: ['bible.page.scss']
})
export class BiblePage {
  imagesRoot: string;
  errorMessage: string;
  testamentTab: string;
  filteredCount: number;
  bibleBooksList: BibleObj[];
  oldBibleBooks: BibleObj[];
  newBibleBooks: BibleObj[];
  totalChapters: number;
  totalVerses: number;
  currKeyword: string;
  public bibleLanguage: string;
  public bibleSearchMode: string;
  public bibleSearchProcessing: string;
  public isGuest: boolean;

  ionViewWillEnter() {
    this.bibleLanguage = this.bible.getLanguage();
    this.bibleSearchMode = this.bible.getSearchMode();
    this.bibleSearchProcessing = this.bible.getSearchProcessing();
    // console.log('Bible Language', this.bibleLanguage);
  }

  constructor(private commonService: CommonService, private bible: BibleService, private router: Router) {
    this.imagesRoot = localStorage.getItem('ImagesFolder');
    this.isGuest = this.commonService.isGuest();
    this.testamentTab = 'New';
    this.getBibleBooks('');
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
      this.getBibleBooks(this.currKeyword);
    }
  }

  Search()
  {
    this.getBibleBooks(this.currKeyword);
  }

  getBibleBooks(kw: string) {
    this.filteredCount = 0;

    if (this.bible.getSearchProcessing() === 'd') {
      // this.commonService.ShowLoading('Loading, please wait...');
      this.bible.getCopyOfBibleJSON().subscribe(
        (bibleData: BibleHierarchy) => {
          const data = this.bible.getBibleBooksOnDevice(bibleData, kw);
          this.bibleBooksList = data.BooksList;
          this.classifyBooks(this.bibleBooksList);
          // this.commonService.HideLoading();
        }
      );
    } else {

      if (kw === '') {
        this.bibleBooksList = this.bible.getBibleBooksCached().BibleObjsList;
        this.classifyBooks(this.bibleBooksList);
      } else {
        this.commonService.ShowLoading('Loading, please wait...');
        this.bible.getBibleBooks(kw).subscribe(
          (data) => {
            console.log('what is in the data ', data);
            this.bibleBooksList = data.BibleObjsList;
            this.classifyBooks(this.bibleBooksList);
            this.commonService.HideLoading();
          },
          (error) => {
            this.errorMessage = error as any;
            this.commonService.HideLoading();
          }
        );
      }
    }
  }

  classifyBooks(bb: BibleObj[]) {
          this.filteredCount = bb.length;
          this.oldBibleBooks = [];
          this.newBibleBooks = [];

          this.totalChapters = 0;
          this.totalVerses = 0;
          let ctr1: number;
          let ctr2: number;

          for (const b of bb) {
            if (b.Testament === 'Old') {
              this.oldBibleBooks.push(b);
            } else if (b.Testament === 'New') {
              this.newBibleBooks.push(b);
            }
            ctr1 = +b.CountChapters;
            ctr2 = +b.CountVerses;
            this.totalChapters += ctr1;
            this.totalVerses += ctr2;
          }
  }

  goToChaptersPage(book: BibleObj) {
    if (this.currKeyword == null) {
      this.currKeyword = '';
    }

    const navigationExtras: NavigationExtras = {
      state: {
        SelBook: book,
        Keyword: this.currKeyword
      }
    };

    this.router.navigate(['tabs/tabMenu', 'BookChaptersPage'], navigationExtras);
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/tabMenu', 'MenuItems']);
  }

  goToSettings() {
    this.router.navigate(['tabs/tabMenu', 'BibleSettingsPage']);
  }

  goToFavorites() {
    this.router.navigate(['tabs/tabMenu', 'BibleFavoritesPage']);
  }
}
