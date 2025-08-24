
import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
// import { InAppBrowserOptions, InAppBrowser } from '@ionic-native/in-app-browser';
import { Platform } from '@ionic/angular';
import { CalendarService } from 'src/services/calendar/calendar.service';
import { AuthService } from 'src/services/auth/auth.service';


@Component({
    selector: 'app-tabCalendar',
    templateUrl: 'tabCalendar.page.html',
    styleUrls: ['tabCalendar.page.scss']
})
export class TabCalendarPage {

    events: Array<any>;
    errorMessage: string;

    constructor(private platform: Platform, private router: Router, public commonService: CommonService, public cal: CalendarService
              , private authService: AuthService) {
      this.GetEventsFromDB();
    }

    GetEventsFromDB() {
        this.commonService.ShowLoading('Loading, please wait...');
        // this.commonService.ShowLoadingByTimer('Loading, please wait...', 2000);
        this.cal.getEvents().subscribe(
            (data) => {
              console.log('what is in the data ', data);
              this.events = data;
              this.commonService.HideLoading();
            },
            (error) => {
              this.errorMessage = error as any;
              this.commonService.HideLoading();
            }
          );
    }

    OpenEvent(currCalEvent: any
      /*, formattedStartDate: string */
      ) {

      /*
      this.platform.ready().then(() => {
        const options: InAppBrowserOptions = {
          zoom: 'no'
        };
        // Opening a URL and returning an InAppBrowserObject
        const browser = InAppBrowser.create(eventLink, '_blank', options);
      });
      */
     const navigationExtras: NavigationExtras = {
        state: {
          SelCalEvent: currCalEvent
          // , SelFormattedStartDate: formattedStartDate
        }
      };

     this.router.navigate(['tabs/tabCalendar', 'CalEventPage'], navigationExtras);
    }
}
