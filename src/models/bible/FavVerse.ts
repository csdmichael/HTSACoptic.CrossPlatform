import { PersonInfo } from '../people/personInfo';

///////////////////////////////////////////////////////////////////////
////// Author: Michael Yaacoub ////////////////////////////////////////
////// Email: csdmichael@gmail.com ////////////////////////////////////
///////////////////////////////////////////////////////////////////////

export class FavVerse{
    public VerseID: string;
    public PersonID: string;
    public TotalSentCount: number;
    public Verse: string;
    public VerseArabic: string;
    public VerseNum: string;
    public ChapterNum: string;
    public Testament: string;
    public TestamentArabic: string;
    public BookName: string;
    public BookNameArabic: string;
    public BookCode: string;
    public BookID: string;
    public Created: string;
    public PersonIds: string;
    public PersonPics: string;
    public PersonDisplayNames: string;
    public FavBy: number;
    public PeopleList: PersonInfo[];

    public constructor() {
        this.PeopleList = [];
    }
}
