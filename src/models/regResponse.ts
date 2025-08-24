export class UserInfo {
        PersonId: string;
        FirstName: string;
        LastName: string;
        DisplayName: string;
        Email: string;
        Phone: string;
        Role: string;
        ACCESS_TOKEN: string;
        EXPIRES_IN: number;
        IsAuth: boolean;
        Message: string;
        HasPic: boolean;
        PicFileName: string;
        IsAppAdmin: boolean;
        AdminOnChurches: string;
        Bio: string;
        DOB: string;
}

export class RegResponse {
    IsSuccess: boolean;
    Message: string;
    user: UserInfo;
}
