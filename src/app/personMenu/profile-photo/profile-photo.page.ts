import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Camera, CameraOptions } from '@ionic-native/camera/ngx';
import { HttpService } from 'src/services/httpService';
import { CommonService } from 'src/services/CommonService';
import { environment } from 'src/environments/environment';

import { UserInfo } from 'src/models/regResponse';
import { AuthService } from 'src/services/auth/auth.service';
import { StorageService } from 'src/services/storage/storage.service';

@Component({
  selector: 'app-profile-photo',
  templateUrl: './profile-photo.page.html',
  styleUrls: ['./profile-photo.page.scss'],
})
export class ProfilePhotoPage {
  public base64Image: string;
  public base64File: string;
  public isMobile: boolean;
  public hasPic: boolean;
  // public myPicURL: string;
  peopleContainerRoot: string;
  accessToken: string;

  private currTab: string;
  constructor(private router: Router, private route: ActivatedRoute, private camera: Camera,
              private http: HttpService, private common: CommonService,
              private  storage: StorageService, private auth: AuthService) {
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.currTab = this.router.getCurrentNavigation().extras.state.CurrTab;
      }
    });

    this.accessToken = localStorage.getItem('ACCESS_TOKEN');

    this.hasPic = (localStorage.getItem('hasPic') === 'true' ? true : false);
    this.peopleContainerRoot = this.common.getPeopleContainerRoot();

    if (this.hasPic) {
      this.base64Image = this.peopleContainerRoot + '/' + localStorage.getItem('picFileName');
    } else {
      this.base64Image = this.peopleContainerRoot + '/NA.jpg';
    }


    if (environment.platformInfo === 'web') {
      this.isMobile = false;
    } else {
      this.isMobile = true;
    }

    // Comment out after testing
    // this.isMobile = true;
  }

  goToPreviousPage() {
    this.router.navigate(['tabs', this.currTab]);
  }

  /*
  accessCamera() {
      const options: CameraOptions = {
        quality: 100,
        targetWidth: 512,
        targetHeight: 512,
        correctOrientation: true,
        destinationType: this.camera.DestinationType.DATA_URL,
        encodingType: this.camera.EncodingType.JPEG,
        mediaType: this.camera.MediaType.PICTURE,
        sourceType: this.camera.PictureSourceType.CAMERA
      };

      this.camera.getPicture(options).then((imageData) => {
        // imageData is either a base64 encoded string or a file URI
        // If it's base64 (DATA_URL):
        this.base64Image = 'data:image/jpeg;base64,' + imageData;
        this.base64File = btoa(this.base64Image);
      }, (err) => {
        // Handle error
      });
  }

  accessGallery() {
      const options: CameraOptions = {
        destinationType: this.camera.DestinationType.DATA_URL,
        sourceType: this.camera.PictureSourceType.SAVEDPHOTOALBUM
      };

      this.camera.getPicture(options).then((imageData) => {
        // imageData is either a base64 encoded string or a file URI
        // If it's base64 (DATA_URL):
        this.base64Image = 'data:image/jpeg;base64,' + imageData;
        this.base64File = btoa(this.base64Image);
      }, (err) => {
        // Handle error
      });
  }
  */
  getPicFileName(): string {
    let fName = '';

    fName = localStorage.getItem('personId') + '_' + this.common.getTimeStamp();

    return fName;
  }

  _handleReaderLoaded(readerEvt) {
      this.common.ShowLoading('Uploading picture...');
      const binaryString = readerEvt.target.result;
      this.base64File = btoa(binaryString);  // Converting binary string data.
      // this.base64Image = this.peopleContainerRoot + '/' + localStorage.getItem('personId') + '_NotExist.jpg';

      this.http.postSecure('api/file/profilepicupload',
        {
          Base64File: this.base64File,
          PicFileName: this.getPicFileName(),
          Container: 'people',
          FileExt: 'jpg'
        },
        this.accessToken
        ).subscribe(
          (data: UserInfo) => {
            this.common.HideLoading();
            if (data.IsAuth) {
              this.common.presentToastTop('Your Profile Photo has been saved!');
              this.storage.initAllStorage(data, data.ACCESS_TOKEN);
            } else
            {
              this.common.presentToastTop(data.Message);
            }
            this.base64Image = this.peopleContainerRoot + '/' + localStorage.getItem('picFileName');
          },
          (error: Error) => {
            this.common.HideLoading();
            this.common.presentToastTop(error.message);
            this.base64Image = this.peopleContainerRoot + '/' + localStorage.getItem('picFileName');
          }
      );
  }



  savePicWeb(event) {
    const file = event.srcElement.files[0];

    const reader = new FileReader();
    reader.onload = this._handleReaderLoaded.bind(this);
    reader.readAsBinaryString(file);

    console.log(file);
  }

  /*
  savePic() {
    if (this.accessToken !== null && this.accessToken !== undefined) {
      if (! this.base64Image.startsWith(this.peopleContainerRoot)) {
        // this.base64Image = this.peopleContainerRoot + '/' + localStorage.getItem('personId') + '_NotExist.jpg';

        this.http.postSecure('api/file/profilepicupload',
          {
            Base64File: this.base64File,
            PicFileName: this.getPicFileName(),
            Container: 'people',
            FileExt: 'jpeg'
          },
          this.accessToken, false
        ).subscribe(
          (data: UserInfo) => {
            if (data.IsAuth) {
              this.common.presentToastTop('Your Profile Photo has been saved!');
              localStorage.setItem('picFileName', data.PicFileName);
              this.storage.initAllStorage(data, data.ACCESS_TOKEN);
            } else
            {
              this.common.presentToastTop(data.Message);
            }
            this.base64Image = this.peopleContainerRoot + '/' + localStorage.getItem('picFileName');
          },
          (error: Error) => {
            this.common.presentToastTop(error.message);
            this.base64Image = this.peopleContainerRoot + '/' + localStorage.getItem('picFileName');
          }
        );
      } else {
        this.common.presentToastTop('Please, select a new photo first!');
      }
    } else {
      this.common.presentToastTop('Your session has expired!');
      this.router.navigate(['login']);
    }
  }
  */

}
