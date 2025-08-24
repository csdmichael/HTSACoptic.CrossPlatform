import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-openAudio',
  templateUrl: 'openAudio.page.html',
  styleUrls: ['openAudio.page.scss']
})
export class OpenAudioPage {

  constructor(private router: Router) {}

  goToPreviousPage() {
    this.router.navigate(['']);
  }
}
