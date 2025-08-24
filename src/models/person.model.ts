///////////////////////////////////////////////////////////////////////
////// Virgin Mary & Archangel Michael Church, Hamden, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////


export class Person{
    LessonsCount: string;
    AttendCount: string;
    // id: string;
    FirstName: string;
    MiddleName: string;
    LastName: string;
    Sex: string;
    MartialStatusID: string;
    MartialStatusName: string;
    FullName: string;

    // Birth Info
    // ------------
    DOB: string;
    DOBDay: string;
    DOBMonth: string;
    DOBYear: string;
    BirthCountryID: string;
    BirthCountryName: string;
    BirthStateID: string;
    BirthCityID: string;
    BirthCityName: string;
    BirthZipCode: string;

    // Current Address
    // ---------------
    StreetNum: string;
    StreetName: string;
    AptNum: string;
    CountryID: string;
    CountryName: string;
    StateID: string;
    CityID: string;
    CityName: string;
    ZipCode: string;

    // Contact Info
    // -------------
    Email: string;
    CellPhone: string;
    HomePhone: string;

    Occupation: string;
    Industry: string;

    CurrPrimChurchID: string;
    SecChurchID: string;
    FatherOfConfession: Person;

    YearsOld: string;

    FatherID: string;
    MotherID: string;
    FatherName: string;
    MotherName: string;
    AttendPerc: string;
    kidColor: string;
    KidID: string;
    KidName: string;
    PersonName: string;
    PersonID: string;
    mailToLink: string;
    callLink: string;
    Relation: string;
    StatusID: string;
    StatusName: string;
    Bio: string;
    DOD: string;
    IsSaint: string;
    HasPic: string;
    PictureName: string;
    PicURL: string;
    ClassID: string;
    IsActive: string;

    IsPresent: boolean;

    constructor(obj?: any){
        // this.id = obj && obj.id || null;
        this.PersonID = obj && obj.PersonID || null;
        this.FirstName = obj && obj.FirstName || null;
        this.LastName = obj && obj.LastName || null;
        this.MiddleName = obj && obj.MiddleName || null;
        this.Sex = obj && obj.sex || null;

        this.MartialStatusID = obj && obj.MartialStatusID || null;
        this.MartialStatusName = obj && obj.MartialStatusName || null;

        this.DOB = obj && obj.DOB || null;
        this.DOBDay = obj && obj.DOBDay || null;
        this.DOBMonth = obj && obj.DOBMonth || null;
        this.DOBYear = obj && obj.DOBYear || null;

        this.BirthCountryID = obj && obj.BirthCountryId || null;

        this.BirthStateID = obj && obj.BirthStateId || null;

        this.BirthCityID = obj && obj.BirthCityId || null;

        this.BirthZipCode = obj && obj.birthZipCode || null;

        this.StreetNum = obj && obj.StreetNum || null;
        this.StreetName = obj && obj.StreetName || null;
        this.AptNum = obj && obj.AptNum || null;
 
        this.CountryID = obj && obj.CountryID || null;

        this.StateID = obj && obj.StateID || null;

        this.CityID = obj && obj.CityID || null;

        this.ZipCode = obj && obj.ZipCode || null;

        this.Email = obj && obj.Email || null;
        this.CellPhone = obj && obj.CellPhone || null;
        this.HomePhone = obj && obj.HomePhone || null;

        this.Occupation = obj && obj.Occupation || null;
        this.Industry = obj && obj.Industry || null;

        this.CurrPrimChurchID = obj && obj.CurrPrimChurchID || null;
        this.SecChurchID = obj && obj.SecChurchID || null;
        // this.FatherOfConfession.PersonID = obj && obj.FatherOfConfession || null;
        this.YearsOld = obj && obj.YearsOld || null;
        this.FatherID = obj && obj.FatherID || null;
        this.MotherID = obj && obj.MotherID || null;
        this.FatherName = obj && obj.FatherName || null;
        this.MotherName = obj && obj.MotherName || null;
        this.AttendPerc = obj && obj.AttendPerc || 0;
        this.AttendCount = obj && obj.AttendCount || 0;
        this.LessonsCount = obj && obj.LessonsCount || 0;
        this.kidColor = 'white';
        this.KidID = obj && obj.KidID || null;


        this.Relation = obj && obj.Relation || null;
        this.StatusID = obj && obj.StatusID || null;
        this.Bio = obj && obj.Bio || null;
        this.StatusName = obj && obj.StatusName || null;
        this.DOD = obj && obj.DOD || null;
        this.IsSaint = obj && obj.IsSaint || 0;
        this.HasPic = obj && obj.HasPic || 0;

        this.PersonName = obj && obj.PersonName || null;
        this.KidName = this.PersonName;
        this.PicURL = obj && obj.PicURL || null;
        this.ClassID = obj && obj.ClassID || null;
        this.IsActive = obj && obj.IsActive || 1;
        this.PictureName = obj && obj.PictureName || null;
    }
}