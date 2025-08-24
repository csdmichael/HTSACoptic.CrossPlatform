import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LibraryFilesPage } from './libraryFiles.page';
import { LibraryService } from 'src/services/library/library.service';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: LibraryFilesPage }])
  ],
  providers: [LibraryService],
  declarations: [LibraryFilesPage]
})
export class LibraryFilesPageModule {}
