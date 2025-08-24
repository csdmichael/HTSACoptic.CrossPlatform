import { Component,  Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-person-details',
  templateUrl: './person-details.component.html',
  styleUrls: ['./person-details.component.scss'],
})
export class PersonDetailsComponent {
  @Input() PersonDetails: any;
  @Input() PicUrl: string;
  @Input() IsSaint: boolean;
  // private peopleContainerRoot: string;
  imagesRoot: string;
  // public googleMapsPersonAddress: string;

  constructor(private router: Router) {
    // this.peopleContainerRoot = localStorage.getItem('PeopleContainer');
    this.imagesRoot = localStorage.getItem('ImagesFolder');

    /*
    this.googleMapsPersonAddress = 'https://www.google.com/maps/place/' +
                                    this.PersonDetails.address + ', ' + this.PersonDetails.city
                                    + ', ' + this.PersonDetails.state + ' ' + this.PersonDetails.country;
    */
  }

  emailPerson() {
    window.open('mailto:' + this.PersonDetails.Email);
  }

  callPerson() {
    window.open('tel:' + this.PersonDetails.phone);
  }

  smsPerson() {
    window.open('sms:' + this.PersonDetails.phone);
  }
}
