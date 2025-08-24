///////////////////////////////////////////////////////////////////////
////// Virgin Mary & Archangel Michael Church, Hamden, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////

export class Module {
    ModuleID: string;
    ModuleName: string;
    ModuleParam: string;
    ImageName: string;
    TargetPage: string;
    isHidden: boolean;
    isForAppAdmin: boolean;
    isForChurchAdmin: boolean;

    constructor(obj?: any){
        this.ModuleID = obj && obj.ModuleID || null;
        this.ModuleName = obj && obj.ModuleName ||  null;
        this.ModuleParam = obj && obj.ModuleParam ||  null;
        this.ImageName = obj && obj.ImageName || null;
        this.TargetPage = obj && obj.TargetPage || null;
        this.isHidden = obj && obj.isHidden || null;
        this.isForAppAdmin = obj && obj.isForAppAdmin || null;
        this.isForChurchAdmin = obj && obj.isForChurchAdmin || null;
    }
}