import { Component } from '@angular/core';
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
// import * as jsPDF from 'jspdf';
import { CommonService } from 'src/services/CommonService';
import { FileDownloadService } from 'src/services/fileDownload/file-download.service';
import { LibraryService } from 'src/services/library/library.service';
import { DynaTreeItem } from 'src/models/DynaTreeItem.model';
// import { InAppBrowserOptions, InAppBrowser } from '@ionic-native/in-app-browser';


@Component({
  selector: 'app-readPDF',
  templateUrl: 'readPDF.page.html',
  styleUrls: ['readPDF.page.scss']
})

// ------------------------------------------------------------------------------------------
// -------------------- PDF Viewer ----------------------------------------------------------
// ---------- URL: https://www.npmjs.com/package/ng2-pdf-viewer
// ------------------------------------------------------------------------------------------

export class ReadPDFPage {
  docsRoot: string;
  // pdfRelUrl: string;
  public pdfUrl: string;
  currPlatform: string;
  // public iframePDF: string;
  public pdfSrc: any;
  public pdfBase64: string;
  public pdfBlob: Blob;
  public pdfBlobUrl: string;

  srcApiFolderRoot: string;
  srcFolderRoot: string;
  srcModuleName: string;
  srcCurrFolder: DynaTreeItem;

  constructor(private router: Router, private common: CommonService, private route: ActivatedRoute, 
              private fds: FileDownloadService, private library: LibraryService) {
      console.log('ionViewDidLoad ResumeView');
      this.currPlatform = this.common.getPlatform();

      this.route.queryParams.subscribe(params => {

        console.log('NavigationExtras = ', this.router.getCurrentNavigation());
        if (this.router.getCurrentNavigation().extras.state) {
          this.pdfUrl = this.router.getCurrentNavigation().extras.state.pdfUrl;
          // this.pdfUrl = 'https://htsawebsite.azurewebsites.net/library/books/Agpeya/Midnight.pdf';

          this.srcApiFolderRoot = this.router.getCurrentNavigation().extras.state.SrcApiFolderRoot;
          this.srcFolderRoot = this.router.getCurrentNavigation().extras.state.SrcFolderRoot;
          this.srcModuleName = this.router.getCurrentNavigation().extras.state.SrcModuleName;
          this.srcCurrFolder = this.router.getCurrentNavigation().extras.state.SrcCurrFolder;

         
          /*
          if (this.currPlatform === 'web') {
          */
          const fileStorageRoot = this.common.getFileStorageURL();
            
          this.common.ShowLoading('Opening PDF...');
          this.library.downloadFile(this.pdfUrl.replace(fileStorageRoot + '/', '')).subscribe(
              (data: any) => {
                console.log('Data: ', data);
                if (data.isSuccess) {
                  this.pdfBase64 = data.message;
                  console.log('Data Base 64 received');
                  this.pdfBlob = this.fds.b64toBlob(this.pdfBase64, 'application/pdf');
                  console.log('Data Base 64 transformed to Blob');
                  this.pdfBlobUrl = URL.createObjectURL(this.pdfBlob);
                  console.log('PDF Blob Url', this.pdfBlobUrl);
                  this.pdfSrc = {
                    url: this.pdfBlobUrl,
                    withCredentials: true
                  };
                  this.common.HideLoading();
                } else {
                  this.common.presentToastTop(data.message);
                  this.common.HideLoading();
                }
              },
              (error: Error) => {
                this.common.HideLoading();
                this.common.presentToastTop(error.message);
              }
            );
            
          } 
          /*
          }
          else {
            this.fds.download(this.pdfUrl, 'PDF Viewer');
          }
          */
      });
  }

  /*
  openInAppBrowser() {
    const options: InAppBrowserOptions = {
      zoom: 'no',
      location: 'no'
    };

    // Opening a URL and returning an InAppBrowserObject
    const browser = InAppBrowser.create(this.pdfUrl, '_self', options);

  }
  */

  goToPreviousPage() {
    let navigationExtras: NavigationExtras;
    navigationExtras = {
      state: {
        ApiFolderRoot: this.srcApiFolderRoot, // Root Path for Library Files on Storage
        FolderRoot: this.srcFolderRoot,
        ModuleName: this.srcModuleName, // Name of Module to display in title of Library Files Page
        CurrFolder: this.srcCurrFolder
      }
    };

    this.router.navigate(['tabs/tabMenu/LibraryRouter', 'LibraryFiles'], navigationExtras);
  }
}
