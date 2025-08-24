export class PersonInfo {
    PersonId: string;
    FirstName: string;
    MiddleName: string;
    LastName: string;
    DisplayName: string;
    HasPic: number;
    PictureName: string;
    PictureUrl: string;
    Initials: string;
    DOD: string;
    Bio: string;
    // PictureUrl: string;

    public setInitials() {
        this.Initials = '';
        let displayNameList: string[];
        displayNameList = this.DisplayName.split(' ');
        // tslint:disable-next-line: prefer-for-of
        for (let ctr = 0; ctr < displayNameList.length; ctr ++) {
            this.Initials += displayNameList[ctr].substr(0, 1);
        }
    }
}
