///////////////////////////////////////////////////////////////////////
////// Virgin Mary & Archangel Michael Church, Hamden, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////

import {Country} from "./country.model";
import {State} from "./state.model";

export class City{
    CityID: string;
    CityName: string;
    CountryID: string;
    StateID: string;

    constructor(obj?: any){
        this.CityID = obj && obj.CityID || null;
        this.CityName = obj && obj.CityName || null;
        this.CountryID = obj && obj.CountryID || null;
        this.StateID = obj && obj.StateID || null;
    }
}