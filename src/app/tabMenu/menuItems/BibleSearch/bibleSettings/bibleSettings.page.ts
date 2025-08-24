import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BibleService } from 'src/services/bible/bible.service';

@Component({
  selector: 'app-bibleSettings',
  templateUrl: 'bibleSettings.page.html',
  styleUrls: ['bibleSettings.page.scss']
})
export class BibleSettingsPage {
  public bibleLanguage: string;
  public bibleSearchMode: string;
  public bibleSearchProcessing: string;

  constructor(private router: Router, private bible: BibleService) {
    this.bibleLanguage = bible.getLanguage();
    this.bibleSearchMode = bible.getSearchMode();
    this.bibleSearchProcessing = bible.getSearchProcessing();
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/tabMenu', 'BiblePage']);
  }

  changeSearchProcessing(event) {
    console.log('Search Processing Selection:', event.detail.value);
    this.bible.setSearchProcessing(event.detail.value);
    this.bibleSearchProcessing = event.detail.value;
  }

  changeLanguage(event) {
    console.log('Language Selection', event.detail.value);
    this.bible.setLanguage(event.detail.value);
    this.bibleLanguage = event.detail.value;
  }

  changeSearchMode(event) {
    console.log('Search Mode Selection', event.detail.value);
    this.bible.setSearchMode(event.detail.value);
    this.bibleSearchMode = event.detail.value;
  }
}
