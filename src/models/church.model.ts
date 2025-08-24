///////////////////////////////////////////////////////////////////////
////// Virgin Mary & Archangel Michael Church, Hamden, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////


export class Church{
    ChurchID: string;
    ChurchName: string;
    CAddress: string; 
    CountryID: string;
    StateID: string;
    CityID: string;
    CityName: string;
    ZipCode: string;
    LocLatitude: string;
    LocLongitude: string;
    ChurchInfoHtml: string;
    StatusID: string; // Person - Church Membership status
    JoinTime: string;

    constructor(obj?: any){
        this.ChurchID = obj && obj.ChurchID || null;
        this.ChurchName = obj && obj.ChurchName || null;
        this.CAddress = obj && obj.CAddress || null;
        this.CountryID = obj && obj.CountryID || null;
        this.StateID = obj && obj.StateID || null;
        this.CityID = obj && obj.CityID || null;
        this.CityName = obj && obj.CityName || null;
        this.ZipCode = obj && obj.ZipCode || null;
        this.LocLatitude = obj && obj.Latitude || null;
        this.LocLongitude = obj && obj.Longitude || null;
        this.StatusID = obj && obj.StatusID || null;
        this.JoinTime = obj && obj.JoinTime || null;

    }
}