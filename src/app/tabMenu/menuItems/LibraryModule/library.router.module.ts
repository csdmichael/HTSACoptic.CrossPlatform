import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LibraryCategoriesPageModule } from './libraryCategories/libraryCategories.module';

const routes: Routes = [
  {
    path: 'tabs/tabMenu/LibraryRouter',
    redirectTo: 'LibraryCategories',
    pathMatch: 'full'
  },
  {
      path: 'LibraryCategories', loadChildren:
        './libraryCategories/libraryCategories.module#LibraryCategoriesPageModule'
  },
  {
    path: 'LibraryFiles', loadChildren: './libraryFiles/libraryFiles.module#LibraryFilesPageModule'
  },
  {
    path: 'DisplayPic', loadChildren: './displayPic/displayPic.module#DisplayPicPageModule'
  },
  {
    path: 'OpenAudio', loadChildren: './openAudio/openAudio.module#OpenAudioPageModule'
  },
  {
    path: 'PlayVideo', loadChildren: './playVideo/playVideo.module#PlayVideoPageModule'
  },
  {
    path: 'ReadPDF', loadChildren: './readPDF/readPDF.module#ReadPDFPageModule'
  }
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes), LibraryCategoriesPageModule
  ],
  exports: [RouterModule]
})
export class LibraryPageRoutingModule {}
