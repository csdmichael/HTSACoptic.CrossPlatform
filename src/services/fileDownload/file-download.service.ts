import { File } from '@ionic-native/file/ngx';
import {
  FileTransfer,
  FileTransferObject
} from '@ionic-native/file-transfer/ngx';
import { FileOpener } from '@ionic-native/file-opener/ngx';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class FileDownloadService {

  fileTransfer: FileTransferObject;
  constructor(
    private fileOpener: FileOpener,
    // tslint:disable-next-line: deprecation
    private transfer: FileTransfer,
    private file: File
  ) {}

  b64toBlob = (b64Data, contentType = '', sliceSize = 512) => {
    const byteCharacters = atob(b64Data);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      const slice = byteCharacters.slice(offset, offset + sliceSize);

      const byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }

    const blob = new Blob(byteArrays, {type: contentType});
    return blob;
  }

  download(url: string, title: string, contentType = '') {
    this.fileTransfer = this.transfer.create();
    this.fileTransfer
      .download(url, this.file.dataDirectory + title)
      .then(entry => {
        console.log('download complete: ' + entry.toURL());
        this.fileOpener
          .open(entry.toURL(), contentType)
          .then(() => console.log('File is opened'))
          .catch(e => console.log('Error opening file', e));
      });
  }

  getFileExt(url: string): string {
    let fileExt: string;
    let urlParts: string[];
    urlParts = url.split('.');

    fileExt = urlParts[urlParts.length - 1];
    console.log('File Ext', fileExt);
    return fileExt;
  }

  getBlobUrl(downloadedFile, fileUrlVal): string {
    let fileBlobUrl = '';
    if (downloadedFile.isSuccess) {
      let fileBase64: string;
      fileBase64 = downloadedFile.message;
      console.log('Data Base 64 received');
      let fileBlob: Blob;
      let mediaType: string;
      let fileExt: string;
      let mediaTypeExt: string;
      fileExt = this.getFileExt(fileUrlVal);

      if (fileExt === 'jpg' || fileExt === 'jpeg') {
        mediaType = 'image';
        mediaTypeExt = 'jpeg';
      } else if (fileExt === 'png') {
        mediaType = 'image';
        mediaTypeExt = 'png';
      }  else if (fileExt === 'pdf') {
        mediaType = 'application';
        mediaTypeExt = 'pdf';
      } else if (fileExt === 'mp3') {
        mediaType = 'audio';
        mediaTypeExt = 'mpeg';
      } else if (fileExt === 'mp4') {
        mediaType = 'video';
        mediaTypeExt = 'mp4';
      }

      fileBlob = this.b64toBlob(fileBase64, mediaType + '/' + mediaTypeExt);
      console.log('Data Base 64 transformed to Blob');
      fileBlobUrl = URL.createObjectURL(fileBlob);
      console.log('File Blob Url', fileBlobUrl);
    }
    return fileBlobUrl;
  }
}
