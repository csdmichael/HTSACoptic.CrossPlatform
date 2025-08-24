import { Injectable } from '@angular/core';
import { HttpService } from 'src/services/httpService';
import { Observable, BehaviorSubject } from 'rxjs';
import { User } from '../../models/user';
import { RegResponse } from '../../models/regResponse';
import { tap } from 'rxjs/operators';
import { PeopleListResponse } from 'src/models/people/peopleListResponse';
import { StorageService } from '../storage/storage.service';

@Injectable()
export class PersonService {
  authSubject  =  new  BehaviorSubject(false);
  private userToken: string;
  private apiPersonUrl: string;

  constructor(private http: HttpService, private storage: StorageService) {
    this.userToken = localStorage.getItem('ACCESS_TOKEN');
    this.apiPersonUrl = 'api/person';
   }

  changePassword(oldPassword: string, newPassword: string): Observable<any> {
    return this.http.postSecure('api/person/passwordchange',
      {
        OldPassword: oldPassword,
        NewPassword: newPassword
      },
      this.userToken
    );
  }

  getPersonInitials(displayName: string) {
    if (displayName != null && displayName !== undefined) {
      const nameParts: string[] = displayName.split(' ');
      const firstNameIndex = 0;
      const lastNameIndex: number = nameParts.length - 1;

      const firstInitial: string = nameParts[firstNameIndex].substr(0, 1);
      const lastInitial: string = nameParts[lastNameIndex].substr(0, 1);

      return firstInitial + lastInitial;
    } else {
      return '';
    }
  }

  getUserDetails(): Observable<any> {
    // const accessToken = localStorage.getItem('ACCESS_TOKEN');
    return this.http.getSecure(this.apiPersonUrl + '/userdetails', this.userToken);
  }

  update(user: User): Observable<RegResponse> {
    return this.http.postSecure<RegResponse>(this.apiPersonUrl + '/update', user, this.userToken).pipe(
      tap(
        (res: RegResponse ) => {

          if (res.user === null || res.user === undefined) {
            res.IsSuccess = false;
            res.Message = 'Server Error, please try again later!';
          } else if (res.user) {
            if (res.IsSuccess) {
              this.storage.initAllStorage(res.user, res.user.ACCESS_TOKEN);
              this.authSubject.next(true);
            }
          }
        }
      )

    );
  }

  getPeople(isActive: number, searchKeyword: string, isSaint: number): Observable<PeopleListResponse> {
    if (isSaint === 1) {
      return this.http.get(this.apiPersonUrl + '/saints?isActive=' + isActive.toString()
                                + '&searchKeyword=' + searchKeyword);
    } else {
      return this.http.getSecure(this.apiPersonUrl + '/people?isActive=' + isActive.toString()
                                + '&searchKeyword=' + searchKeyword + '&isSaint=0', this.userToken);
    }
  }

  getPersonDetails(personId: string, isSaint: boolean): Observable<RegResponse> {
    if (isSaint) {
      return this.http.get(this.apiPersonUrl + '/saintdetails/' + personId);
    } else {

    }
    return this.http.getSecure(this.apiPersonUrl + '/details/' + personId, this.userToken);
  }
}
