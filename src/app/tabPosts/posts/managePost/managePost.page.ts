import { Component } from '@angular/core';
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
import { CommonService } from 'src/services/CommonService';
import { HttpService } from 'src/services/httpService';
import { Post } from 'src/models/post.model';
import { PostsService } from 'src/services/posts/posts.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-managePost',
  templateUrl: 'managePost.page.html',
  styleUrls: ['managePost.page.scss']
})
export class ManagePostPage {
  // public base64Image: string;
  public base64File: string;
  // private postFileName: string;
  private postsContainerRoot: string;
  private accessToken: string;
  public currPost: Post;
  public isNew: boolean;

  constructor(private router: Router, private common: CommonService,
              private http: HttpService, private route: ActivatedRoute, private post: PostsService
            , private alertCtrl: AlertController) {

    this.accessToken = localStorage.getItem('ACCESS_TOKEN');
    this.postsContainerRoot = this.common.getPostsContainerRoot();

    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.isNew = this.router.getCurrentNavigation().extras.state.IsNew;
        this.currPost = this.router.getCurrentNavigation().extras.state.CurrPost;
      }

      if (this.isNew || this.currPost === undefined || this.currPost === null) {
        this.currPost = new Post();
        this.currPost.PostImageName = 'blank.png';
        this.currPost.PostImageUrl = this.postsContainerRoot + '/' + this.currPost.PostImageName;
      }
    });
  }


  goToPreviousPage() {
    const navigationExtras: NavigationExtras = {
      state: {
        SrcPage: 'ManagePostPage'
      }
    };
    this.router.navigate(['tabs/tabPosts', 'Posts'], navigationExtras);
  }


  getPicFileName(): string {
    let fName = '';

    fName = 'Post_' + this.common.getTimeStamp();

    return fName;
  }

  _handleReaderLoaded(readerEvt) {
      this.common.ShowLoading('Uploading picture...');
      const binaryString = readerEvt.target.result;
      this.base64File = btoa(binaryString);  // Converting binary string data.
      // this.base64Image = this.peopleContainerRoot + '/' + localStorage.getItem('personId') + '_NotExist.jpg';

      this.currPost.PostImageName = this.getPicFileName() + '.jpg';
      this.http.postSecure('api/file/postpicupload',
        {
          Base64File: this.base64File,
          PicFileName: this.getPicFileName(),
          Container: 'posts',
          FileExt: 'jpg'
        },
        this.accessToken
        ).subscribe(
          (data: any) => {
            this.common.HideLoading();
            if (data.IsSuccess) {
              this.common.presentToastTop('Post Photo has been saved!');
            } else {
              this.common.presentToastTop(data.Message);
            }
            // this.base64Image = this.postsContainerRoot + '/' + this.postFileName + '.jpg';
            this.currPost.PostImageUrl = this.postsContainerRoot + '/' + this.currPost.PostImageName;
          },
          (error: Error) => {
            this.common.HideLoading();
            this.common.presentToastTop(error.message);
            this.currPost.PostImageName = 'blank.png';
            this.currPost.PostImageUrl = this.postsContainerRoot + '/' + this.currPost.PostImageName;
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

  savePost() {

    this.common.ShowLoading('Saving Post...');
    this.post.savePost(this.isNew, this.currPost).subscribe(
      (data: any) => {
        this.common.HideLoading();
        if (data.Result.IsSuccess) {
          this.common.presentToastTop('Post has been saved successfully!');
          this.goToPreviousPage();
        } else {
          this.common.presentToastTop(data.Message);
        }
      },
      (error: Error) => {
        this.common.HideLoading();
        this.common.presentToastTop(error.message);
        this.currPost.PostImageName = 'blank.png';
        this.currPost.PostImageUrl = this.postsContainerRoot + '/' + this.currPost.PostImageName;
      }
    );
  }

  async deletePost() {
    const alert = await this.alertCtrl.create({
      header: 'Confirm Delete Post',
      message: 'Are you sure you want to delete this Post?',
      buttons: [
          {
              text: 'No',
              handler: () => {
                  console.log('Cancel clicked');
              }
          },
          {
              text: 'Yes',
              handler: () => {
                this.common.ShowLoading('Deleting Post...');
                this.post.deletePost(this.currPost.PostID).subscribe(
                    (data: any) => {
                      this.common.HideLoading();
                      if (data.Result.IsSuccess) {
                        this.common.presentToastTop('Post has been deleted!');
                        this.goToPreviousPage();
                      } else {
                        this.common.presentToastTop(data.Message);
                      }
                    },
                    (error: Error) => {
                      this.common.HideLoading();
                      this.common.presentToastTop(error.message);
                    }
                 );
              }
          }
      ]
    });

    alert.present();
  }
}
