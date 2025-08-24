///////////////////////////////////////////////////////////////////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////

export class BibleObj{
    Testament: string;
    TestamentArabic: string;
    BookName: string;
    BookNameArabic: string;
    BookCode: string;
    BookID: string;
    ChapterNum: string;
    VerseID: string;
    VerseNum: string;
    Verse: string;
    VerseArabic: string;
    CountVerses: string;
    CountChapters: string;
    IsFavVerse: boolean;

    constructor(obj?: any){
        this.Testament = obj && obj.Testament || null;
        this.TestamentArabic = obj && obj.TestamentArabic || null;
        this.BookName = obj && obj.BookName || null;
        this.BookNameArabic = obj && obj.BookNameArabic || null;
        this.BookCode = obj && obj.BookCode || null;
        this.BookID = obj && obj.BookID || null;
        this.ChapterNum = obj && obj.ChapterNum || null;
        this.VerseID = obj && obj.VerseID || null;
        this.VerseNum = obj && obj.VerseNum || null;
        this.Verse = obj && obj.Verse || null;
        this.VerseArabic = obj && obj.VerseArabic || null;
        this.CountVerses = obj && obj.CountVerses || null;
        this.CountChapters = obj && obj.CountChapters || null;
        this.IsFavVerse = false;
    }
}