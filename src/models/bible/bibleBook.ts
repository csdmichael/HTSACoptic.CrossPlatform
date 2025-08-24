import { BibleChapter } from './bibleChapter';

export class BibleBook {
    public Testament: string;
    public TestamentArabic: string;
    public BookName: string;
    public BookNameArabic: string;
    public BookCode: string;
    public BookID: string;
    public CountChapters: number;
    public CountVerses: number;
    public ChaptersList: BibleChapter[];

    public BibleBook() {
        this.ChaptersList = [];
    }
}
