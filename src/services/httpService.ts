import { Injectable  } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';
import * as JWT from 'jwt-decode';
import 'rxjs/add/operator/catch';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { StorageService } from './storage/storage.service';

@Injectable()
export class HttpService {
    url: any;
    authSubject: any;

    constructor(private http: HttpClient, private router: Router, private storage: StorageService) { }
    getBase<T>(url: string, userAccessToken: string, isSecure: boolean): Observable<T> {

        let apisBaseURL: string = environment.apisURL;
        apisBaseURL += apisBaseURL.endsWith('/') ? '' : '/';
        // url = apisBaseURL + 'api/' + url;
        url = apisBaseURL + url;
        console.log(url);

        let additionalHeaders: HttpHeaders;
        if (isSecure) {
            additionalHeaders = new HttpHeaders({
                Authorization: 'Bearer ' + userAccessToken
            });
            return this.http.get<T>(url, { headers: additionalHeaders });
        } else {
            return this.http.get<T>(url);
        }

    }

    async logout() {

        await this.storage.clearStorage().then(
            () => {
                this.router.navigate(['login']);
            }
        );
        // await this.authSubject.next(false);
    }

    get<T>(url: string): Observable<T> {
        return this.getBase<T>(url, '', false);
    }

    getFromLocalJSON<T>(url: string): Observable<T> {
        return this.http.get<T>(url);
    }

    getSecure<T>(url: string, userAccessToken: string): Observable<T> {
        const decodedToken = JWT(userAccessToken);
        // decodedToken.exp = 1565212335
        console.log(decodedToken);
        return this.getBase<T>(url, userAccessToken, true).pipe(
            tap(
                () => {},
                (err: any) => {
                    if (err instanceof HttpErrorResponse) {
                        if (err.status === 401) {
                            this.logout();
                            return;
                        }
                    }
                }
            )
        );
    }

    postSecure<T>(url: string, body: any, userAccessToken: string, isxport?: boolean): Observable<T> {
        const decodedToken = JWT(userAccessToken);
        console.log(decodedToken);
        return this.postBase<T>(url, body, userAccessToken, isxport, true).pipe(
            tap(
                () => {},
                (err: any) => {
                    if (err instanceof HttpErrorResponse) {
                        if (err.status === 401) {
                            this.logout();
                            return;
                        }
                    }
                }
            )
        );
    }

    post<T>(url: string, body: any, isxport?: boolean): Observable<T> {
        return this.postBase<T>(url, body, '', isxport, false);
    }

    // check to see if other methods use post. If not, make body type of Object.

    postBase<T>(url: string, body: any, userAccessToken: string,
                isxport?: boolean, isSecure?: boolean): Observable<T> {
        let apisBaseURL: string = environment.apisURL;
        apisBaseURL += apisBaseURL.endsWith('/') ? '' : '/';
        // url = apisBaseURL + 'api/' + url;
        url = apisBaseURL + url;

        console.log(url);
        console.log(body);

        if (isSecure) {
            let additionalHeaders = new HttpHeaders({
                Authorization: 'Bearer ' + userAccessToken
            });

            if (isxport) {
                additionalHeaders = new HttpHeaders({
                    Authorization: 'Bearer ' + userAccessToken,
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                });
            }
            return this.http.post<T>(url, body, { headers: additionalHeaders});
        }

        return this.http.post<T>(url, body);

    }

    postFile<T>(url: string, file: any, userAccessToken: string): Observable<T> {
        let apisBaseURL: string = environment.apisURL;
        apisBaseURL += apisBaseURL.endsWith('/') ? '' : '/';
        // url = apisBaseURL + 'api/' + url;
        url = apisBaseURL + url;

        console.log(url);
        console.log(file);

        const additionalHeaders = new HttpHeaders({
                    Authorization: 'Bearer ' + userAccessToken,
                    'Content-Type': 'multipart/form-data'
        });
        return this.http.post<T>(url, file, { headers: additionalHeaders});
        }
}