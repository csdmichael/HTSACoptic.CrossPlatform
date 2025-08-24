import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { bibleBooks } from 'src/constants/bibleBooks';
import { HttpService } from '../httpService';
import { environment } from 'src/environments/environment';
import { tap } from 'rxjs/operators';
import { BibleObj } from 'src/models/bible/bibleObj.model';
import { BibleHierarchy } from 'src/models/bible/bibleHierarchy';
import { BibleBook } from 'src/models/bible/bibleBook';

export class BibleJSONInst {
  BooksList: any;
}

export class BookInst {
  BookInst: any;
}

export class ChapInst {
  ChapInst: any;
}

@Injectable({
  providedIn: 'root'
})
export class BibleService {

  private apiGetBibleBooksURL: string;
  private apiGetBibleChapsURL: string;
  private apiGetBibleVersesURL: string;
  private localBibleJSONURL: string;
  private tokenVal: string; // = 'itadminmastertoken!!!';
  private accessToken: string;

  constructor(private http: HttpService) {
    this.tokenVal = localStorage.getItem('token');

    this.accessToken = localStorage.getItem('ACCESS_TOKEN');
    this.apiGetBibleBooksURL = 'bible/GetBooks?Token=' + this.tokenVal;
    this.apiGetBibleChapsURL = 'bible/GetChapters?Token=' + this.tokenVal;
    this.apiGetBibleVersesURL = 'bible/GetVerses?Token=' + this.tokenVal;
    this.localBibleJSONURL = '../../assets/data/HolyBible.json';

    this.initSettings();
   }

   /*
   setHolyBibleJSON(bibleJSON: any) {
      localStorage.setItem('HolyBibleJSON', bibleJSON);
   }

   getHolyBibleJSON(): any {
    return localStorage.getItem('HolyBibleJSON');
   }
  */
   // Set Default Bible Search Settings
  initSettings() {
    if (localStorage.getItem('BibleSeachProcessing') === undefined || localStorage.getItem('BibleSeachProcessing') === null) {
      if (environment.platformInfo === 'web') {
        this.setSearchProcessing('s'); // Search Processing is on Server
      } else {
        this.setSearchProcessing('d'); // Search Processing is on Device
      }
      this.setLanguage('enar'); // Language = English & Arabic
      this.setSearchMode('p'); // Search Mode = Partial Word (Not Whole Word)
    }
  }

  setSearchProcessing(settingValue: string) {
    localStorage.setItem('BibleSeachProcessing', settingValue);
  }

  setLanguage(settingValue: string) {
    localStorage.setItem('BibleLanguage', settingValue);
  }

  setSearchMode(settingValue: string) {
    localStorage.setItem('BibleSearchMode', settingValue);
  }

  getSearchProcessing(): string {
    return localStorage.getItem('BibleSeachProcessing').toString();
  }

  getLanguage(): string {
    return localStorage.getItem('BibleLanguage').toString();
  }

  getSearchMode(): string {
    return localStorage.getItem('BibleSearchMode').toString();
  }

  // -----------------------------------------------------------------------------------
    // ------------------------BIBLE SEARCH-----------------------------------------------
    // -----------------------------------------------------------------------------------
    public getBibleBooks(Keyword: string): Observable<any> {
      let apiURLVal = this.apiGetBibleBooksURL;
      if (Keyword !== '') {
        apiURLVal += '&Keyword=' + Keyword;
      } else {
        apiURLVal = '../assets/data/bibleBooks.json';
      }
      return this.http.get(apiURLVal);
  }

  getCopyOfBibleJSON(): Observable<BibleHierarchy> {
    return this.http.getFromLocalJSON(this.localBibleJSONURL);
  }

  private filterBibleOnDevice(filteredBibleJSON: BibleHierarchy, Keyword: string, bookId: string, chapNum: string): any {
    if (bookId !== null && bookId !== '') {
      // tslint:disable-next-line: prefer-for-of
      for (let ctr = 0; ctr < filteredBibleJSON.BooksList.length; ctr++) {
        if (filteredBibleJSON.BooksList[ctr].BookID === bookId) {
          let currBook = new BookInst();
          currBook.BookInst = filteredBibleJSON.BooksList[ctr];
          filteredBibleJSON.BooksList.splice(0);
          filteredBibleJSON.BooksList.push(currBook.BookInst);

          if (chapNum !== null && chapNum !== '') {
            // tslint:disable-next-line: prefer-for-of
            for (let ctr2 = 0; ctr2 < filteredBibleJSON.BooksList[0].ChaptersList.length; ctr2++) {
              if (filteredBibleJSON.BooksList[0].ChaptersList[ctr2].ChapterNum === chapNum) {
                let currChap = new ChapInst();
                currChap.ChapInst = filteredBibleJSON.BooksList[0].ChaptersList[ctr2];
                filteredBibleJSON.BooksList[0].ChaptersList.splice(0);
                filteredBibleJSON.BooksList[0].ChaptersList.push(currChap.ChapInst);
                break;
              }
            }
          }
          break;
        }
      }
    }

    if (Keyword !== '') {
      // tslint:disable-next-line: prefer-for-of
      for (let ctr = 0; ctr < filteredBibleJSON.BooksList.length; ctr++) {
        // tslint:disable-next-line: prefer-for-of
        for (let ctr2 = 0; ctr2 < filteredBibleJSON.BooksList[ctr].ChaptersList.length; ctr2++) {
          let verseList = [];
          // tslint:disable-next-line: prefer-for-of
          for (let ctr3 = 0; ctr3 < filteredBibleJSON.BooksList[ctr].ChaptersList[ctr2].VersesList.length; ctr3++) {
            let verseObj = filteredBibleJSON.BooksList[ctr].ChaptersList[ctr2].VersesList[ctr3];
            const verseVal = verseObj.Verse;
            const verseArabicVal = verseObj.VerseArabic;
            const keywordFirstUpper = Keyword.charAt(0).toUpperCase() + Keyword.toLowerCase().substr(1, Keyword.length - 1);
            if (verseVal.toLowerCase().includes(Keyword.toLowerCase()) || verseArabicVal.includes(Keyword)) {
              verseObj.Verse = verseObj.Verse.replace(Keyword.toLowerCase(), '<mark><b>' + Keyword.toLowerCase() + '</b></mark>');
              verseObj.VerseArabic = verseObj.VerseArabic.replace(Keyword, '<mark><b>' + Keyword + '</b></mark>');
              verseObj.Verse = verseObj.Verse.replace(keywordFirstUpper, '<mark><b>' + keywordFirstUpper + '</b></mark>');
              verseList.push(verseObj);
            }
          }
          filteredBibleJSON.BooksList[ctr].ChaptersList[ctr2].VersesList = verseList;
        }
      }
    }

    let booksHasChaps = [];
    // tslint:disable-next-line: prefer-for-of
    for (let ctr = 0; ctr < filteredBibleJSON.BooksList.length; ctr++) {
      let currBook = filteredBibleJSON.BooksList[ctr];
      let chapsHasVerses = [];
      let versesCount = 0;
      // tslint:disable-next-line: prefer-for-of
      for (let ctr2 = 0; ctr2 < currBook.ChaptersList.length; ctr2++) {
        let currChap = currBook.ChaptersList[ctr2];
        versesCount += currChap.VersesList.length;
        if (currChap.VersesList.length > 0) {
          chapsHasVerses.push(currChap);
        }

      }
      currBook.ChaptersList = chapsHasVerses;
      currBook.CountChapters = filteredBibleJSON.BooksList[ctr].ChaptersList.length;
      currBook.CountVerses = versesCount;

      if (currBook.ChaptersList.length > 0) {
        booksHasChaps.push(currBook);
      }
    }
    filteredBibleJSON.BooksList = booksHasChaps;

    return filteredBibleJSON;

  }

  public getBibleBooksOnDevice(bibleData: BibleHierarchy, Keyword: string): any {
    let bibleBooks = this.filterBibleOnDevice(bibleData, Keyword, null, null);
    
    return bibleBooks;
  }

  public getBibleBooksCached(): any {
    return bibleBooks;
  }

  public getBibleChapters(Keyword: string, bookID: string): Observable<any> {
      let apiURLVal = this.apiGetBibleChapsURL;
      if (Keyword !== '') {
        apiURLVal += '&Keyword=' + Keyword;
      }
      if (bookID !== '') {
        apiURLVal += '&BookID=' + bookID;
      }
      return this.http.get(apiURLVal);
  }

  public getBibleChaptersOnDevice(bibleData: BibleHierarchy, Keyword: string, bookID: string): any {
    const data = this.filterBibleOnDevice(bibleData, Keyword, bookID, null);
    let chaptersList = [];
    if (data.BooksList.length > 0) {
      chaptersList = data.BooksList[0].ChaptersList;
    }
    // tslint:disable-next-line: prefer-for-of
    for (let ctr2 = 0; ctr2 < chaptersList.length; ctr2++) {
      chaptersList[ctr2].CountVerses = chaptersList[ctr2].VersesList.length;
      chaptersList[ctr2].BookID = bookID;
      chaptersList[ctr2].BookName = data.BooksList[0].BookName;
      chaptersList[ctr2].BookNameArabic = data.BooksList[0].BookNameArabic;
    }
    return chaptersList;
  }

  public getBibleVerses(Keyword: string, bookID: string, chapterNum: string): Observable<any> {
      let apiURLVal = this.apiGetBibleVersesURL;
      if (Keyword !== '') {
        apiURLVal += '&Keyword=' + Keyword;
      }
      if (bookID !== '') {
        apiURLVal += '&BookID=' + bookID;
      }
      if (chapterNum !== '') {
        apiURLVal += '&ChapterNum=' + chapterNum;
      }
      return this.http.get(apiURLVal);
  }

  public getBibleVersesOnDevice(bibleData: BibleHierarchy, Keyword: string, bookID: string, chapNum: string): any {
    const data = this.filterBibleOnDevice(bibleData, Keyword, bookID, chapNum);
    let versesList = [];
    if (data.BooksList.length > 0) {
      if (data.BooksList[0].ChaptersList.length > 0) {
        versesList = data.BooksList[0].ChaptersList[0].VersesList;
      }
    }
    return versesList;
  }

  ///////////////////////////////////////////////////////////////
  ////// Favorites //////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////
  public addVerseToFavorites(verseId: string): Observable<any> {
    const apiURLVal = 'api/biblefavs/add';

    return this.http.postSecure(apiURLVal,
      {VerseId: verseId}, this.accessToken);
  }

  public removeVerseFromFavorites(verseId: string): Observable<any> {
    const apiURLVal = 'api/biblefavs/delete';

    return this.http.postSecure(apiURLVal,
      {VerseId: verseId}, this.accessToken);
  }

  public getMyFavVerses(): Observable<any> {
    const apiURLVal = 'api/biblefavs/myverses';

    return this.http.getSecure(apiURLVal, this.accessToken);
  }

  public geAllFavVerses(): Observable<any> {
    const apiURLVal = 'api/biblefavs/allverses';

    return this.http.getSecure(apiURLVal, this.accessToken);
  }
}
