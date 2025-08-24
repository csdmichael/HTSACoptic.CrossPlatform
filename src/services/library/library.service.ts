import { Injectable } from '@angular/core';
import { HttpService } from '../httpService';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable()
export class LibraryService {

  constructor(private http: HttpService) { }

  readLibrary(folderRoot: string): Observable<any> {
    return this.http.get('api/file/library?rootFolder=' + folderRoot);
  }

  
  downloadFile(folderRoot: string): Observable<any> {
    return this.http.get('api/file/download?filePath=' + folderRoot);
  }
  
  openFileUsingSASToken(fileUrl: string): string {
    return fileUrl + '?' + environment.storageSASToken;
  }
}
