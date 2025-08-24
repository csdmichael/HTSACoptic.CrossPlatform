import { Component } from '@angular/core';
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { DynaTreeItem } from 'src/models/DynaTreeItem.model';
import { LibraryService } from 'src/services/library/library.service';
import { FileDownloadService } from 'src/services/fileDownload/file-download.service';
import { SafeUrl, DomSanitizer } from '@angular/platform-browser';
import { InAppBrowserOptions, InAppBrowser } from '@ionic-native/in-app-browser';

@Component({
  selector: 'app-libraryFiles',
  templateUrl: 'libraryFiles.page.html',
  styleUrls: ['libraryFiles.page.scss']
})
export class LibraryFilesPage {
  imagesRoot: string;
  errorMessage: string;
  currFolder: DynaTreeItem;
  ofolderChildren: DynaTreeItem[];
  folderChildren: DynaTreeItem[];

  folderRoot: string;
  apiFolderRoot: string;
  module: string;

  docsRoot: string;

  showPlayAll: boolean;
  showPlayAllVideo: boolean;
  showShowAll: boolean;
  is3DNavAudio: boolean;
  is3DNavImages: boolean;
  is3DNavVideo: boolean;
  foldersHier: DynaTreeItem[];
  // storageSASToken: string;

  constructor(private router: Router, private common: CommonService, private route: ActivatedRoute,
              private library: LibraryService, private fds: FileDownloadService, private sanitizer: DomSanitizer) {
    this.docsRoot = this.common.getFileStorageURL();
    // this.storageSASToken = this.common.getStorageSASToken();
    this.foldersHier = [];
    this.route.queryParams.subscribe(params => {
      console.log('NavigationExtras = ', this.router.getCurrentNavigation());
      if (this.router.getCurrentNavigation().extras.state) {
        this.apiFolderRoot = this.router.getCurrentNavigation().extras.state.ApiFolderRoot;
        this.folderRoot = this.router.getCurrentNavigation().extras.state.FolderRoot;
        this.module = this.router.getCurrentNavigation().extras.state.ModuleName;
        this.currFolder = this.router.getCurrentNavigation().extras.state.CurrFolder;
      }

      this.goToFolderLevel();
    });
  }

  goToFolderLevel() {
    if (this.currFolder === undefined || this.currFolder === null) {
      this.getLibrary();
    } else {
      this.filterFiles();
    }
  }

  filterFiles() {
      this.showPlayAll = false;
      this.showShowAll = false;
      this.is3DNavAudio = false;
      this.is3DNavImages = false;
      this.ofolderChildren = this.currFolder.children;
      this.folderChildren = [];
      for (let f of this.ofolderChildren) {
        f.fullFileURL = this.docsRoot + '/' + this.folderRoot + f.relativeFileURL;

        if (f.title.endsWith('.pdf')) {
          f.thumbnailURL = '../assets/icon/pdf.png';
          this.folderChildren.push(f);
        } else if (f.title.endsWith('.mp3')){
          f.thumbnailURL = '../assets/icon/mp3Main.png';
          this.folderChildren.push(f);
          this.showPlayAll = true;
        } else if (f.title.endsWith('.mp4')) {
          f.thumbnailURL = '../assets/icon/Videos.png';
          this.folderChildren.push(f);
          this.showPlayAllVideo = true;
        } else if ((f.title.endsWith('.jpg') || f.title.endsWith('.jpeg') || f.title.endsWith('.png'))) {
          if (f.fullFileURL.startsWith(this.docsRoot)) {
            /*
            this.library.downloadFile(f.fullFileURL.replace(this.docsRoot + '/', '')).subscribe(
              (data: any) => {
                console.log('Data: ', data);
                if (data.isSuccess) {
                  f.thumbnailURL = this.fds.getBlobUrl(data, f.fullFileURL);
                  this.folderChildren.push(f);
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
            f.thumbnailURL = this.library.openFileUsingSASToken(f.fullFileURL);
            this.folderChildren.push(f);
            this.showShowAll = true;
          }
        } else if (!f.isFolder) {
          // Ignore unsupported formats
        } else if (f.isFolder) {
          // Folders
          f.thumbnailURL = '../assets/icon/folder.png';
          this.folderChildren.push(f);
          if (f.children) {
            if (f.children[0] && f.children[0].title.endsWith('.mp3')) {
              this.is3DNavAudio = true;
              this.showPlayAll = true;
            } else if (f.children[0] && f.children[0].title.endsWith('.mp4')) {
              this.is3DNavVideo = true;
              this.showPlayAllVideo = true;
            } else if (f.children[0] && (f.children[0].title.endsWith('.jpg') || f.children[0].title.endsWith('.png'))) {
              this.is3DNavImages = true;
              this.showShowAll = true;
            }
          }
        }
      }
  }

  getLibrary() {
      this.common.ShowLoading('Loading, please wait...');
      this.library.readLibrary(this.apiFolderRoot).subscribe(
        (data) => {
          console.log('what is in the data ', data);
          this.currFolder = data.data;
          if (this.currFolder) {
            this.filterFiles();
          }
          this.common.HideLoading();
        },
        (error: Error) => {
          this.common.HideLoading();
          this.common.presentToastTop(error.message);
        }
      );
  }

  sanitize(url: string) {
    let sanitizedUrl: SafeUrl;
    sanitizedUrl = this.sanitizer.bypassSecurityTrustUrl(url);
    console.log('Sanitized Url', sanitizedUrl);
    return sanitizedUrl;
}

  goToFolderPage(folder: DynaTreeItem) {
      if (folder.isFolder && folder.children && folder.children.length > 0) {
        // this.navCtrl.push('LibraryPage', {Folder: folder, Module: this.module, FolderRoot: this.folderRoot});
        /*
        let navigationExtras: NavigationExtras;
        navigationExtras = {
          state: {
            ApiFolderRoot: this.apiFolderRoot, // Root Path for Library Files on Storage
            Folder: folder,
            // Root Folder to start with in Library Files Page. Library Files page recursively drills into Folders
            FolderRoot: this.folderRoot,
            Module: this.module // Name of Module to display in title of Library Files Page
          }
        };
        this.router.navigate(['tabs/tabMenu/LibraryRouter', 'LibraryFiles'], navigationExtras);
        */
        let navFolder: DynaTreeItem;
        navFolder = new DynaTreeItem();
        navFolder = this.currFolder;
        this.foldersHier.push(navFolder);
        this.currFolder = folder;
        this.filterFiles();
      }

      if (folder.isFolder && (!folder.children || folder.children.length < 1)) {
        this.common.presentToast('No files exit in this folder');
      } else if (folder.isFolder !== true && folder.title.endsWith('pdf')) {
        // this.navCtrl.push('ReadPDFPage', {pdfUrl: folder.fullFileURL});
        let navigationExtras: NavigationExtras;
        navigationExtras = {
          state: {
            pdfUrl: folder.fullFileURL,
            SrcApiFolderRoot: this.apiFolderRoot,
            SrcFolderRoot: this.folderRoot,
            SrcModuleName: this.module,
            SrcCurrFolder: this.currFolder
          }
        };
        this.router.navigate(['tabs/tabMenu/LibraryRouter', 'ReadPDF'], navigationExtras);

      } else if (folder.isFolder !== true && folder.title.endsWith('mp3')) {
        // this.navCtrl.push('OpenAudioPage',
        //  {SongsCount:'Single', songUrl: folder.fullFileURL, songFileName: folder.title, Title: "Audio Player"});
        
        /*
        let navigationExtras: NavigationExtras;
        navigationExtras = {
          state: {
            SongsCount: 'Single',
            songUrl: folder.fullFileURL,
            songFileName: folder.title,
            Title: 'Audio Player',
            SrcApiFolderRoot: this.apiFolderRoot,
            SrcFolderRoot: this.folderRoot,
            SrcModuleName: this.module,
            SrcCurrFolder: this.currFolder
          }
        };
        this.router.navigate(['tabs/tabMenu/LibraryRouter', 'OpenAudio'], navigationExtras);
        */
        this.openFileInAppBrowser(folder.fullFileURL);

      } else if (folder.isFolder !== true && folder.title.endsWith('mp4')) {
        // this.navCtrl.push('PlayVideoPage', 
        //  {SongsCount:'Single', songUrl: folder.fullFileURL, songFileName: folder.title, Title: "Video Player"});
        
        /*
        let navigationExtras: NavigationExtras;
        navigationExtras = {
          state: {
            SongsCount: 'Single',
            songUrl: folder.fullFileURL,
            songFileName: folder.title,
            Title: 'Video Player',
            SrcApiFolderRoot: this.apiFolderRoot,
            SrcFolderRoot: this.folderRoot,
            SrcModuleName: this.module,
            SrcCurrFolder: this.currFolder
          }
        };
        this.router.navigate(['tabs/tabMenu/LibraryRouter', 'PlayVideo'], navigationExtras);
        */
        this.openFileInAppBrowser(folder.fullFileURL);

      } else if (folder.isFolder !== true && folder.title.endsWith('jpg') || folder.title.endsWith('jpeg')
        || folder.title.endsWith('png')) {
        // this.navCtrl.push('DisplayPicPage', {ImagesCount:'Single', imgUrl: folder.fullFileURL});
        
        let navigationExtras: NavigationExtras;
        navigationExtras = {
          state: {
            ImagesCount: 'Single',
            imgUrl: folder.fullFileURL,
            SrcApiFolderRoot: this.apiFolderRoot,
            SrcFolderRoot: this.folderRoot,
            SrcModuleName: this.module,
            SrcCurrFolder: this.currFolder
          }
        };
        this.router.navigate(['tabs/tabMenu/LibraryRouter', 'DisplayPic'], navigationExtras);
      
      }
  }

  openFileInAppBrowser(fileUrl: string) {
    
    
    
    // this.common.ShowLoadingByTimer("Loading Media File...", 2000);
    /*
    this.common.ShowLoading("Loading Media File...");
    this.library.downloadFile(fileUrl.replace(this.docsRoot + '/', '')).subscribe(
      (data: any) => {
        console.log('Data: ', data);
        if (data.isSuccess) {
          let localFileUrl = this.fds.getBlobUrl(data, fileUrl);
          
          const options: InAppBrowserOptions = {
            zoom: 'no'
          };
      
          // Opening a URL and returning an InAppBrowserObject
          const browser = InAppBrowser.create(localFileUrl, '_blank', options);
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
    */

    const options: InAppBrowserOptions = {
      zoom: 'no'
    };

    // Opening a URL and returning an InAppBrowserObject
    const browser = InAppBrowser.create(this.library.openFileUsingSASToken(fileUrl), '_blank', options);
  }

  goToPlayAll() {
      let cnt: string;
      if (this.is3DNavAudio) {
        cnt = '3D';
      } else {
        cnt = 'Multiple';
      }
      // this.navCtrl.push('OpenAudioPage',
      //  {SongsCount:cnt, SongsList:this.folderChildren, Title: this.currFolder.title, FolderRoot: this.folderRoot});
      let navigationExtras: NavigationExtras;
      navigationExtras = {
          state: {
            SongsCount: cnt,
            SongsList: this.folderChildren,
            Title: this.currFolder.title,
            FolderRoot: this.folderRoot
          }
      };
      this.router.navigate(['tabs/tabMenu/LibraryRouter', 'OpenAudio'], navigationExtras);
    }

    goToPlayAllVideo() {
      let cnt: string;
      if (this.is3DNavVideo) {
        cnt = '3D';
      } else {
        cnt = 'Multiple';
      }
      // this.navCtrl.push('PlayVideoPage',
      //  {SongsCount:cnt, SongsList:this.folderChildren, Title: this.currFolder.title, FolderRoot: this.folderRoot});

      let navigationExtras: NavigationExtras;
      navigationExtras = {
          state: {
            SongsCount: cnt,
            SongsList: this.folderChildren,
            Title: this.currFolder.title,
            FolderRoot: this.folderRoot
          }
      };
      this.router.navigate(['tabs/tabMenu/LibraryRouter', 'PlayVideo'], navigationExtras);
    }

    goToShowAll() {
      let cnt: string;
      if (this.is3DNavImages) {
        cnt = '3D';
      } else {
        cnt = 'Multiple';
      }
      // Todo: this.navCtrl.push('DisplayPicPage',
      //  {ImagesCount:cnt, ImagesList:this.folderChildren, Title: this.currFolder.title, FolderRoot: this.folderRoot});
      let navigationExtras: NavigationExtras;
      navigationExtras = {
          state: {
            ImagesCount: cnt,
            ImagesList: this.folderChildren,
            Title: this.currFolder.title,
            FolderRoot: this.folderRoot
          }
      };
      this.router.navigate(['tabs/tabMenu/LibraryRouter', 'DisplayPic'], navigationExtras);
    }

  goToPreviousPage() {
    if (this.foldersHier === undefined || this.foldersHier === null) {
      this.goToSrcPage();
    } else if (this.foldersHier.length === 0) {
      this.goToSrcPage();
    } else if (this.foldersHier.length > 0) {
      this.currFolder = this.foldersHier.pop();
      this.filterFiles();
    }
  }

  goToSrcPage() {
    this.currFolder = null;
    this.foldersHier = [];
    this.router.navigate(['tabs/tabMenu/LibraryRouter', 'LibraryCategories']);
  }


}
