///////////////////////////////////////////////////////////////////////
////// Virgin Mary & Archangel Michael Church, Hamden, CT, USA ////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////

export class DynaTreeItem {
    title: string;
    isFolder: boolean;
    key: string;
    children: DynaTreeItem[];
    thumbnailURL: string;
    relativeFileURL: string;
    fullFileURL: string;

    constructor(obj?: any) {
        this.title = obj && obj.title || null;
        this.isFolder = obj && obj.isFolder || null;
        this.key = obj && obj.key || null;
        this.children = [];
        this.thumbnailURL = '';
        this.relativeFileURL = obj && obj.relativeFileURL || null;
        this.fullFileURL = '';
    }
}
