import { BibleVerse } from './bibleVerse';

export class BibleChapter {
    public ChapterNum: string;
    public VersesList: BibleVerse[];
   public CountVerses: number;
    public BookID: string;
    public BookName: string;
    public BookNameArabic: string;

    public BibleChapter() {
        this.VersesList = [];
    }
}
