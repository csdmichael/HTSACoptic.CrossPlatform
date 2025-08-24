///////////////////////////////////////////////////////////////////////
////// Virgin Mary & Archangel Michael Church, Hamden, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////


export class PersonChurchRole{
    PersonID: string;
    PersonName: string;
    ChurchID: string;
    ChurchRoleID: string;

    constructor(obj?: any){
        this.PersonID = obj && obj.PersonID || null;
        this.PersonName = obj && obj.PersonName || null;
        this.ChurchID = obj && obj.ChurchID || null;
        this.ChurchRoleID = obj && obj.ChurchRoleID || null;
    }
}