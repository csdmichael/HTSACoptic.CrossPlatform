import { Component } from '@angular/core';
import { CommonService } from 'src/services/CommonService';
import { BibleObj } from 'src/models/bible/bibleObj.model';
import { ActivatedRoute, Router, NavigationExtras } from '@angular/router';
import { BibleService } from 'src/services/bible/bible.service';
import { BibleHierarchy } from 'src/models/bible/bibleHierarchy';

@Component({
  selector: 'app-bookChapters',
  templateUrl: 'bookChapters.page.html',
  styleUrls: ['bookChapters.page.scss']
})
export class BookChaptersPage {
  imagesRoot: string;
  errorMessage: string;
  filteredCount: number;

  bookChapters: BibleObj[];
  totalVerses: number;
  currBook: BibleObj;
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

  constructor(private commonService: CommonService, private bible: BibleService, private route: ActivatedRoute, private router: Router) {
    this.imagesRoot = localStorage.getItem('ImagesFolder');
    this.currKeyword = '';
    this.isGuest = this.commonService.isGuest();

    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currBook = this.router.getCurrentNavigation().extras.state.SelBook;
        this.currKeyword = this.router.getCurrentNavigation().extras.state.Keyword;
      }
      this.getBookChapters(this.currKeyword);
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
      this.getBookChapters(this.currKeyword);
    }
  }

  Search()
  {
    this.getBookChapters(this.currKeyword);
  }

  getBookChapters(kw: string) {
    this.filteredCount = 0;
    this.totalVerses = 0;
    // this.commonService.ShowLoadingByTimer('Loading, please wait...', 2000);

    if (this.bible.getSearchProcessing() === 'd') {
      this.bible.getCopyOfBibleJSON().subscribe(
        (bibleData: BibleHierarchy) => {
          this.bookChapters = this.bible.getBibleChaptersOnDevice(bibleData, kw, this.currBook.BookID);
          this.filteredCount = this.bookChapters.length;

          for (const b of this.bookChapters) {
            this.totalVerses += +b.CountVerses;
          }
        }
      );
    } else {
      this.commonService.ShowLoading('Loading, please wait...');

      this.bible.getBibleChapters(kw, this.currBook.BookID).subscribe(
        (data) => {
          console.log('what is in the data ', data);
          this.bookChapters = data.BibleObjsList;
          this.filteredCount = this.bookChapters.length;

          for (const b of this.bookChapters) {
            this.totalVerses += +b.CountVerses;
          }
          this.commonService.HideLoading();
        },
        (error) => {
          this.errorMessage = error as any;
          this.commonService.HideLoading();
        }
      );
    }
  }

  goToVersesPage(chap: BibleObj) {
    const navigationExtras: NavigationExtras = {
      state: {
        SelChapter: chap,
        Keyword: this.currKeyword
      }
    };
    this.router.navigate(['tabs/tabMenu', 'VersesPage'], navigationExtras);
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/tabMenu', 'BiblePage']);
  }

  goToSettings() {
    this.router.navigate(['tabs/tabMenu', 'BibleSettingsPage']);
  }

  goToFavorites() {
    this.router.navigate(['tabs/tabMenu', 'BibleFavoritesPage']);
  }
}
