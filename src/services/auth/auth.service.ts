import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable, BehaviorSubject } from 'rxjs';
import { RegResponse, UserInfo } from '../../models/regResponse';
import { CommonService } from 'src/services/CommonService';
import { User } from '../../models/user';
import { HttpService } from '../httpService';
import * as JWT from 'jwt-decode';
import { StorageService } from '../storage/storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  authSubject  =  new  BehaviorSubject(false);
  private apiPersonUrl: string;

  constructor(private  http: HttpService, 
              private commonService: CommonService, private storage: StorageService) {
    this.apiPersonUrl = 'api/person';
  }


  register(user: User): Observable<RegResponse> {
    return this.http.post<RegResponse>(this.apiPersonUrl + '/register', user).pipe(
      tap(
        (res: RegResponse ) => {

          if (res.user === null || res.user === undefined) {
            res.IsSuccess = false;
            res.Message = 'Server Error, please try again later!';
          } else if (res.user) {
            if (res.IsSuccess) {
              this.storage.initLocalStorage(res.user, res.user.ACCESS_TOKEN);
              this.authSubject.next(true);
            }
          }
        }
      )

    );
  }

  getAccessToken(): Promise<any> {
    return this.storage.get('ACCESS_TOKEN');
  }

  decodeToken(userAccessToken: string): UserInfo {
    const decodedToken: any = JWT(userAccessToken);
    const userInfo: UserInfo = new UserInfo();

    if (decodedToken !== null && decodedToken !== undefined) {
      userInfo.DisplayName = decodedToken.displayName;
      userInfo.ACCESS_TOKEN = userAccessToken;
      userInfo.IsAuth = true;
      userInfo.Email = decodedToken.email;
      userInfo.PersonId = decodedToken.unique_name;
      userInfo.Role = decodedToken.role;
      userInfo.Phone = decodedToken.phone;
      userInfo.EXPIRES_IN = decodedToken.exp;
      userInfo.HasPic = decodedToken.hasPic;
      userInfo.PicFileName = decodedToken.picFileName;
      userInfo.IsAppAdmin = decodedToken.isAppAdmin;
      userInfo.AdminOnChurches = decodedToken.adminOnChurches;
    }

    return userInfo;
  }


  login(userId: string, password: string): Observable<RegResponse> {
    const authRequest = {
      UserId: userId,
      Password: password
    };
    return this.http.post(this.apiPersonUrl + '/login', authRequest).pipe(
      tap((res: RegResponse) => {

        if (res.user === null || res.user === undefined) {
          res.IsSuccess = false;
          res.Message = 'Server Error, please try again later!';
        } else if (res.user) {
          if (res.IsSuccess) {
            // this.initStorage(res.user);
            this.authSubject.next(true);
          }
        }
      })
    );
  }

  getUserInfo(accessToken: string): Observable<UserInfo> {
    return this.http.getSecure(this.apiPersonUrl + '/userinfo', accessToken);
  }

  resetPassword(userId: string): Observable<any> {
    const emailObj = { Email: userId }
    return this.http.post(this.apiPersonUrl + '/passwordreset', emailObj);
  }

  resendActivationCode(): Observable<any> {
    const userAccessToken = localStorage.getItem('ACCESS_TOKEN');

    return this.http.postSecure(this.apiPersonUrl + '/accountactivationcode', null, userAccessToken);
  }

  deleteAccount(): Observable<any> {
    const userAccessToken = localStorage.getItem('ACCESS_TOKEN');

    return this.http.postSecure(this.apiPersonUrl + '/accountdelete', null, userAccessToken);
  }

  activateAccount(activationCode: string): Observable<any> {
    const strObj = {
      StrValue: activationCode
    };
    const userAccessToken = localStorage.getItem('ACCESS_TOKEN');

    return this.http.postSecure(this.apiPersonUrl + '/accountactivate', strObj, userAccessToken);
  }

  async logout() {
    await this.http.logout();
  }

  isLoggedIn() {
    return this.authSubject.asObservable();
  }
}
