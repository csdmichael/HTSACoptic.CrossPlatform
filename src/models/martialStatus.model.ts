///////////////////////////////////////////////////////////////////////
////// Virgin Mary & Archangel Michael Church, Hamden, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////

export class MartialStatus{
    MartialStatusID: string;
    MartialStatusName: string;

    constructor(obj?: any){
        this.MartialStatusID = obj && obj.MartialStatusID || null;
        this.MartialStatusName = obj && obj.MartialStatusName || null;
    }
}