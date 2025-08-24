import { Component,  Input } from '@angular/core';
import { Router } from '@angular/router';
import { FavVerse } from 'src/models/bible/FavVerse';

@Component({
  selector: 'app-fav-verses',
  templateUrl: './fav-verses.component.html',
  styleUrls: ['./fav-verses.component.scss'],
})
export class FavVersesComponent {
  @Input() favVersesList: FavVerse[];
  @Input() favsTab: string;
  @Input() bibleLanguage: string;


  constructor(private router: Router) {
  }
}
