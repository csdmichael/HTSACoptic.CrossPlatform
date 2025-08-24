import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../httpService';

@Injectable({
  providedIn: 'root'
})
export class CalendarService {
  private apiEventsUrl: string;

  constructor(private http: HttpService) {
    this.apiEventsUrl = 'calendar/GetGroupedEventsFromDB';
  }

  public getEvents(): Observable<any>  {
    return this.http.get(this.apiEventsUrl);
  }
}
