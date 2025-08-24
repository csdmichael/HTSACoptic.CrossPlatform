import { Component } from '@angular/core';
import { ActivatedRoute, Router, NavigationExtras } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { Calendar } from '@ionic-native/calendar/ngx';
import { environment } from 'src/environments/environment';
import { Church } from 'src/models/church.model';
import { ChurchService } from 'src/services/church/church.service';
// import { InAppBrowserOptions, InAppBrowser } from '@ionic-native/in-app-browser';

@Component({
  selector: 'app-calEvent',
  templateUrl: 'calEvent.page.html',
  styleUrls: ['calEvent.page.scss']
})
export class CalEventPage {

  // churchesList: Church[];
  // errorMessage: string;
  // defChurchID: string;
  // currentChurch: Church;
  churchesList: Church[];
  errorMessage: string;
  defChurchID: string;
  currentChurch: Church;
  currCalEvent: any;
  formattedStartDate: string;
  posterUrl: string;
  calendarContainerRoot: string;
  showPoster: boolean;
  showHtml: boolean;
  lastUpdated: string;
  startDate: string;

  constructor(private common: CommonService, private route: ActivatedRoute, private router: Router,
              private calendar: Calendar, private church: ChurchService
    ) {
    this.calendarContainerRoot = localStorage.getItem('CalendarContainer');
    this.getChurchInfo();
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currCalEvent = this.router.getCurrentNavigation().extras.state.SelCalEvent;
        // this.formattedStartDate = this.router.getCurrentNavigation().extras.state.SelFormattedStartDate;

        this.posterUrl = this.calendarContainerRoot + '/' + this.currCalEvent.PosterId;

        this.lastUpdated = this.currCalEvent.LastUpdated.replace('T', ' ');
        this.startDate = this.currCalEvent.StartDateTime;
        this.startDate = this.startDate.split('T')[0];

        if (this.currCalEvent.PosterId !== '') {
          this.showPoster = true;
         } else {
            this.showPoster = false;
        }

        if (this.currCalEvent.DetailsHtml !== '') {
          this.showHtml = true;
         } else {
            this.showHtml = false;
        }
      }
    });
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/tabCalendar']);
  }

  // downloadEvent() {}

  getChurchInfo()
    {
      this.defChurchID = localStorage.getItem('defChurch');
      this.common.ShowLoadingByTimer('Loading, please wait...', 2000);
      this.church.getChurches().subscribe(
        (data) => {
          console.log('what is in the data ', data);
          this.churchesList = data.ChurchesList;
          for (const ch of this.churchesList) {
            if (this.defChurchID === ch.ChurchID)
            {
              this.currentChurch = ch;
              break;
            }
          }
        },
        (error) => this.errorMessage = error as any
      );
    }

  downloadEvent() {
    let jsStartDate: Date;
    let jsEndDate: Date;

    jsStartDate = new Date(this.currCalEvent.StartDateTime);
    jsEndDate = new Date(this.currCalEvent.EndDateTime);

    if (environment.platformInfo !== 'web') {
      jsStartDate.setHours(jsStartDate.getHours() + 4);
      jsEndDate.setHours(jsEndDate.getHours() + 4);
    }
    let toastMsg: string;

    const churchAddress = this.currentChurch.CAddress + ', '
          + this.currentChurch.CityName + ', ' + this.currentChurch.StateID + ' ' +
          this.currentChurch.ZipCode + ', ' + this.currentChurch.CountryID;

    toastMsg = 'Event Details'
    + '\r\nStart: ' + jsStartDate.toString()
    + '\r\nEnd: ' + jsEndDate.toString()
    + '\r\nLocation: ' + churchAddress;

    // this.rest.presentToast(toastMsg);


    if (environment.platformInfo !== 'web') {
      this.calendar.createEvent(this.currCalEvent.Summary, churchAddress, 'This event is downloaded from Church Google Calendar',
      jsStartDate, jsEndDate)
        .then(
        (msg) => {
          console.log(msg);
          // this.rest.presentToast(msg);
          toastMsg += '\r\nEvent has been added to your Calendar!';
          this.common.presentToast(toastMsg);
        },
        (err) => {
          console.log(err);
          this.common.presentToast(err);
        }
      );
    } else {
      toastMsg += '\r\nEvent can not be added! This feature is only available on Mobile devices!';
      this.common.presentToast(toastMsg);
    }
  }


}
