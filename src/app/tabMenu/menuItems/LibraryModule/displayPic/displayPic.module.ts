import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DisplayPicPage } from './displayPic.page';
import { LibraryService } from 'src/services/library/library.service';
import { FileDownloadService } from 'src/services/fileDownload/file-download.service';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: DisplayPicPage }])
  ],
  providers: [LibraryService, FileDownloadService],
  declarations: [DisplayPicPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DisplayPicPageModule {}
