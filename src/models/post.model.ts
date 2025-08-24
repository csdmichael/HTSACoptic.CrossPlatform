


export class Post{

    
    PostID:string;
    PersonID:string;
    PersonName:string;
    PostBody:string;
    PostTime:string;
    PostImageName:string;
    PostImageUrl:string;
    PictureName: string;
    PictureURL: string;

    constructor(obj?: any){
        this.PostID = obj && obj.PostID || null;
        this.PersonID = obj && obj.PersonID || null;
        this.PersonName = obj && obj.PersonName || null;
        this.PostBody = obj && obj.PostBody || null;
        this.PostTime = obj && obj.PostTime || null;
        this.PostImageName = obj && obj.PostImageName || null;
        this.PictureName = obj && obj.PictureName || null;
        this.PostImageUrl = obj && "../../assets/icon/Posts/" + obj.PostImageName || null;
        this.PictureURL = "";
    }
}