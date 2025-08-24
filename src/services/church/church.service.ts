import { Injectable } from '@angular/core';
import { HttpService } from '../httpService';
import { Observable, observable } from 'rxjs';
import { Church } from 'src/models/church.model';
import { PeopleListResponse } from 'src/models/people/peopleListResponse';

@Injectable({
  providedIn: 'root'
})
export class ChurchService {

  constructor(private http: HttpService) { }

  joinChurch(churchId: string): Observable<any> {
    const personName = localStorage.getItem('displayName');
    const email = localStorage.getItem('email');
    return this.http.postSecure('api/church/memberadd', { ChurchID : churchId, Email: email, PersonName: personName}
      , localStorage.getItem('ACCESS_TOKEN'));
  }

  approveMember(churchId: string, personId: string, email: string, personName: string): Observable<any> {
    return this.http.postSecure('api/church/member/approve', { ChurchID : churchId, PersonID: personId, Email: email, PersonName:
      personName},
                                localStorage.getItem('ACCESS_TOKEN'));
  }

  rejectMember(churchId: string, personId: string, email: string, personName: string): Observable<any> {
    return this.http.postSecure('api/church/member/reject', { ChurchID : churchId, PersonID: personId, Email: email,
      PersonName: personName},
                                localStorage.getItem('ACCESS_TOKEN'));
  }

  getChurchesMembership(): Observable<any> {
    return this.http.getSecure('api/church/member', localStorage.getItem('ACCESS_TOKEN'));
  }

  public getChurches(): Observable<any>  {
    return this.http.get('api/church/list');
  }

  public getMembersRequests(churchId: string): Observable<any>  {
    return this.http.getSecure('api/church/membersrequests/' + churchId, localStorage.getItem('ACCESS_TOKEN'));
  }

  public getMembers(churchId: string): Observable<any>  {
    return this.http.getSecure('api/church/memberslist/' + churchId, localStorage.getItem('ACCESS_TOKEN'));
  }

  public refreshChurchMembershipStatusIndicator(isGuest: boolean, churchId: string) {
    // Get Church Membership Status Indicator
    // -----------------------------------------
    if (!isGuest) {
      return this.getChurchesMembership().subscribe(
        (data) => {
          console.log('what is in the data ', data);
          let ch: Church;
          for (ch of data.PersonChurchesList) {
            if (churchId === ch.ChurchID) {
              if (ch.StatusID === 'PEND') {
                localStorage.setItem('JoinIndicator', 'yellow');
              } else if (ch.StatusID === 'ACC') {
                localStorage.setItem('JoinIndicator', 'green');
              } else {
                localStorage.setItem('JoinIndicator', 'red');
              }
              break;
            }
          }
        },
        (error: Error) => {
          // this.common.presentToastTop(error.message);
        }
      );
    }
  }

  public refreshNumOfPendingChurchMembershipRequests(isAppAdmin: boolean, isChurchAdmin: boolean, churchId: string) {
    // If App Admin or Church Admin, get # pending church membership requests
    // ------------------------------------------------------------------------
    if (isAppAdmin || isChurchAdmin) {
      this.getMembersRequests(churchId).subscribe(
        (data: PeopleListResponse) => {
          console.log('what is in the data ', data);
          if (data.IsSuccess) {
            localStorage.setItem('JoinRequestsCount', data.PeopleList.length.toString());
          } else {
            localStorage.setItem('JoinRequestsCount', '0');
            // this.common.presentToastTop(data.Message);
          }
        },
        (error: Error) => {
          // this.common.HideLoading();
          // this.common.presentToastTop(error.message);
        });
      }
  }

}
