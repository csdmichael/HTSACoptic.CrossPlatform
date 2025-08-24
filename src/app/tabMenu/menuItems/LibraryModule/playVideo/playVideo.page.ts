import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-playVideo',
  templateUrl: 'playVideo.page.html',
  styleUrls: ['playVideo.page.scss']
})
export class PlayVideoPage {

  constructor(private router: Router) {}

  goToPreviousPage() {
    this.router.navigate(['']);
  }
}
