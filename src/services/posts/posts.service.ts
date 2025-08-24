import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../httpService';
import { Post } from 'src/models/post.model';

@Injectable()
export class PostsService {

  private apiPostsUrl: string;
  private accessToken: string;
  private defChurch: string;

  constructor(private http: HttpService) {
    this.accessToken = localStorage.getItem('ACCESS_TOKEN');
    this.apiPostsUrl = 'post/';
    this.defChurch = localStorage.getItem('defChurch');
  }

  public getPosts(/*churchID: string*/): Observable<any> {
    return this.http.get(this.apiPostsUrl + 'GetPosts?ChurchID=' + this.defChurch);
  }

  public deletePost(postId: string) {
    return this.http.postSecure(this.apiPostsUrl + 'delete', {PostID: postId}, this.accessToken);
  }

  public savePost(isNew: boolean, post: Post) {

    let postApiAction = '';
    let postObj = {};
    if (isNew) {
      postApiAction = 'post/add';
      postObj = {
        PostBody: post.PostBody,
        PostImageName: post.PostImageName,
        ChurchID: this.defChurch
      };
    } else {
      postApiAction = 'post/update';
      postObj = {
        PostBody: post.PostBody,
        PostImageName: post.PostImageName,
        PostID: post.PostID
      };
    }

    return this.http.postSecure(postApiAction, postObj, this.accessToken);
  }
}
