import { AppFeature } from './appFeature';

///////////////////////////////////////////////////////////////////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////

export class AppVersion{
    VersionId: string;
    ReleaseDate: string;
    UpgradeAction: string;
    IsLatest: number;
    Features: AppFeature[];
    IsExpanded: boolean;
    ArrowIcon: string;

    constructor(obj?: any) {
        this.Features = [];
    }
}
