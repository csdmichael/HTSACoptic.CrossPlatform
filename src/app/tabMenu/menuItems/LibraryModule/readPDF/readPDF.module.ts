import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReadPDFPage } from './readPDF.page';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { LibraryService } from 'src/services/library/library.service';
import { FileDownloadService } from 'src/services/fileDownload/file-download.service';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    PdfViewerModule,
    RouterModule.forChild([{ path: '', component: ReadPDFPage }])
  ],
  providers: [LibraryService, FileDownloadService],
  declarations: [ReadPDFPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ReadPDFPageModule {}
