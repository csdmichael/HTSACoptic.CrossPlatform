import { Component } from '@angular/core';
import { Post } from 'src/models/post.model';
import { CommonService } from 'src/services/CommonService';
import { PostsService } from 'src/services/posts/posts.service';
import { AuthService } from 'src/services/auth/auth.service';
import { PersonService } from 'src/services/person/person.service';
import { Router, NavigationExtras, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tabPosts',
  templateUrl: 'tabPosts.page.html',
  styleUrls: ['tabPosts.page.scss']
})
export class TabPostsPage {

  postsData: Post[];
  churchID: string;
  errorMessage: string;
  i: number;
  postsContainerRoot: string;
  peopleContainerRoot: string;
  public isChurchAdmin: boolean;
  public isAppAdmin: boolean;
  private SrcPage: string;

  constructor(public common: CommonService, private posts: PostsService
            , private authService: AuthService
            , private person: PersonService
            , private router: Router
            , private route: ActivatedRoute) {

    this.postsContainerRoot = localStorage.getItem('PostsContainer');
    this.peopleContainerRoot = localStorage.getItem('PeopleContainer');
    this.churchID = localStorage.getItem('defChurch');
    this.isAppAdmin = this.common.isAppAdmin();
    this.isChurchAdmin = this.common.isChurchAdmin();
    this.SrcPage = null;

    // tslint:disable-next-line: deprecation
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.SrcPage = this.router.getCurrentNavigation().extras.state.SrcPage;

        if (this.SrcPage === 'ManagePostPage') {
          this.getPosts(true);
        }
      }
    });

    if (this.SrcPage === undefined || this.SrcPage === null) {
      this.getPosts(true);
    }
  }

  getPosts(showLoading: boolean) {
    if (showLoading) {
      this.common.ShowLoadingByTimer('Loading, please wait...', 2000);
    }
    this.posts.getPosts(/* churchID */).subscribe(
      (data) => {
        console.log('what is in the data ', data);
        this.postsData = data.PostsList;
        for (const pst of this.postsData) {
          pst.PostImageUrl = this.postsContainerRoot + '/' + pst.PostImageName; // Post_2019-06-16-05-15.jpg
          pst.PictureURL = this.peopleContainerRoot + '/' + pst.PictureName;
        }

        if (showLoading) {
          this.common.HideLoading();
        }
      },
      (error) => {
        this.errorMessage = error as any;
        if (showLoading) {
          this.common.HideLoading();
        }
      }
    );
  }

  goToAddPost() {
    const navigationExtras: NavigationExtras = {
      state: {
        IsNew: true
      }
    };

    this.router.navigate(['tabs/tabPosts', 'ManagePostPage'], navigationExtras);
  }

  goToEditPost(post: Post) {
    const navigationExtras: NavigationExtras = {
      state: {
        IsNew: false,
        CurrPost: post
      }
    };

    this.router.navigate(['tabs/tabPosts', 'ManagePostPage'], navigationExtras);
  }

}
