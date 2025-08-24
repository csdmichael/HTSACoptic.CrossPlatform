///////////////////////////////////////////////////////////////////////
////// Virgin Mary & Archangel Michael Church, Hamden, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////

import {Country} from "./country.model";

export class State{
    StateID: string;
    StateName: string;
    CountryID: string;

    constructor(obj?: any){
        this.StateID = obj && obj.StateID || null;
        this.StateName = obj && obj.StateName || null;
        this.CountryID = obj && obj.CountryID || null;
    }
}