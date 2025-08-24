import { Component } from '@angular/core';
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
import { DynaTreeItem } from 'src/models/DynaTreeItem.model';
import { CommonService } from 'src/services/CommonService';
import { LibraryService } from 'src/services/library/library.service';
import { FileDownloadService } from 'src/services/fileDownload/file-download.service';
import {DomSanitizer, SafeUrl} from '@angular/platform-browser';

@Component({
  selector: 'app-displayPic',
  templateUrl: 'displayPic.page.html',
  styleUrls: ['displayPic.page.scss']
})
export class DisplayPicPage {

  imgUrl: string;
  myImages: DynaTreeItem[];
  title: string;
  ImagesCount: string;
  docsRoot: string;
  folderRoot: string;

  srcApiFolderRoot: string;
  srcFolderRoot: string;
  srcModuleName: string;
  srcCurrFolder: DynaTreeItem;

  constructor(private router: Router, private route: ActivatedRoute, private common: CommonService,
              private library: LibraryService, private fds: FileDownloadService, private sanitizer: DomSanitizer) {

    this.docsRoot = this.common.getFileStorageURL();
    // tslint:disable-next-line: deprecation
    this.route.queryParams.subscribe(params => {
      console.log('NavigationExtras = ', this.router.getCurrentNavigation());
      if (this.router.getCurrentNavigation().extras.state) {
        let imgCnt: string;
        let imgFullUrl: string;
        imgCnt = this.router.getCurrentNavigation().extras.state.ImagesCount;
        imgFullUrl = this.router.getCurrentNavigation().extras.state.imgUrl;

        this.srcApiFolderRoot = this.router.getCurrentNavigation().extras.state.SrcApiFolderRoot;
        this.srcFolderRoot = this.router.getCurrentNavigation().extras.state.SrcFolderRoot;
        this.srcModuleName = this.router.getCurrentNavigation().extras.state.SrcModuleName;
        this.srcCurrFolder = this.router.getCurrentNavigation().extras.state.SrcCurrFolder;

        this.loadPage(imgCnt, imgFullUrl);
      }
    });
  }

  viewImage(img: DynaTreeItem) {
    this.loadPage('Single', img.fullFileURL);
  }

  loadPage(imagesCount: string, imgFullUrl: string) {
    this.ImagesCount = imagesCount;

    if (this.router.getCurrentNavigation() !== null && this.router.getCurrentNavigation() !== undefined) {
      this.folderRoot = this.router.getCurrentNavigation().extras.state.FolderRoot;
    }

    if (this.ImagesCount === 'Single') {
      this.title = 'Image Viewer';
      this.imgUrl = imgFullUrl;
      console.log('Single Image', this.imgUrl);

      // Convert Url to Blob Url
      // this.common.ShowLoadingByTimer('Opening Photo', 1000);
      if (imgFullUrl.startsWith(this.docsRoot)) {
        this.imgUrl = this.library.openFileUsingSASToken(imgFullUrl);
          
        /*
        this.library.downloadFile(imgFullUrl.replace(this.docsRoot + '/', '')).subscribe(
          (data: any) => {
            console.log('Data: ', data);
            if (data.isSuccess) {
              this.imgUrl = this.fds.getBlobUrl(data, imgFullUrl);
              // this.common.HideLoading();
            } else {
              this.common.presentToastTop(data.message);
              // this.common.HideLoading();
            }
          },
          (error: Error) => {
            // this.common.HideLoading();
            this.common.presentToastTop(error.message);
          }
        );
        */
      }

    } else if (this.ImagesCount === 'Multiple') {
      this.title = this.router.getCurrentNavigation().extras.state.Title;
      this.myImages = this.router.getCurrentNavigation().extras.state.ImagesList;
      console.log('Multiple Images', this.myImages);

      for (let img of this.myImages) {
        // Convert Url to Blob Url
        if (img.fullFileURL.startsWith(this.docsRoot)) {

          img.fullFileURL = this.library.openFileUsingSASToken(img.fullFileURL);
          /*
          this.library.downloadFile(img.fullFileURL.replace(this.docsRoot + '/', '')).subscribe(
            (data: any) => {
              console.log('Data: ', data);
              if (data.isSuccess) {
                img.fullFileURL = this.fds.getBlobUrl(data, img.fullFileURL);
              } else {
                this.common.presentToastTop(data.message);
              }
            },
            (error: Error) => {
              this.common.presentToastTop(error.message);
            }
          );
          */
        }
      }

    } else if (this.ImagesCount === '3D') {
      this.title = this.router.getCurrentNavigation().extras.state.Title;
      this.myImages = this.router.getCurrentNavigation().extras.state.ImagesList;
      console.log('3D Images', this.myImages);
      for (let imgFolder of this.myImages) {
        for (let img of imgFolder.children) {
          img.fullFileURL = this.docsRoot + '/' + this.folderRoot + img.relativeFileURL;

          // Convert Url to Blob Url
          if (img.fullFileURL.startsWith(this.docsRoot)) {
            img.fullFileURL = this.library.openFileUsingSASToken(img.fullFileURL);
          
            /*
            this.library.downloadFile(img.fullFileURL.replace(this.docsRoot + '/', '')).subscribe(
              (data: any) => {
                console.log('Data: ', data);
                if (data.isSuccess) {
                  img.fullFileURL = this.fds.getBlobUrl(data, img.fullFileURL);
                } else {
                  this.common.presentToastTop(data.message);
                }
              },
              (error: Error) => {
                this.common.presentToastTop(error.message);
              }
            );
            */
          }
        }
      }
    }
  }

  sanitize(url: string) {
    let sanitizedUrl: SafeUrl;
    sanitizedUrl = this.sanitizer.bypassSecurityTrustUrl(url);
    console.log('Sanitized Url', sanitizedUrl);
    return sanitizedUrl;
}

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
