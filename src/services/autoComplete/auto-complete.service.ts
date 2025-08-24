import {Injectable} from '@angular/core';

import {map} from 'rxjs/operators';
import {Observable, of} from 'rxjs';

import {AutoCompleteService} from 'ionic4-auto-complete';
import { HttpService } from '../httpService';

@Injectable()
export class SimpleService implements AutoCompleteService {
  labelAttribute = 'name';

  private lookupVals: any[] = [];

  constructor(private http: HttpService) {

  }

  getResults(lookupApi: string, keyword: string): Observable<any[]> {
    let observable: Observable<any>;

    if (this.lookupVals.length === 0) {
      observable = this.http.get(lookupApi);
    } else {
      observable = of(this.lookupVals);
    }

    return observable.pipe(
      map(
        (result) => {
          return result.filter(
            (item) => {
              return item.name.toLowerCase().startsWith(
                  keyword.toLowerCase()
              );
            }
          );
        }
      )
    );
  }
}