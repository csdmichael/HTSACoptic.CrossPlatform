import { Component } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { CommonService } from 'src/services/CommonService';

@Component({
  selector: 'app-libraryCategories',
  templateUrl: 'libraryCategories.page.html',
  styleUrls: ['libraryCategories.page.scss']
})
export class LibraryCategoriesPage {
  public isAppAdmin: boolean;

  constructor(private router: Router, private common: CommonService) {
    this.isAppAdmin = this.common.isAppAdmin();
  }

  goToPreviousPage() {
    this.router.navigate(['tabs/tabMenu', 'MenuItems']);
  }

  goToOtherPage(moduleName: string, storageRoot: string) {
    let navigationExtras: NavigationExtras;
    navigationExtras = {
      state: {
        ApiFolderRoot: storageRoot, // Root Path for Library Files on Storage
        FolderRoot: storageRoot, // Root Folder to start with in Library Files Page. Library Files page recursively drills into Folders
        ModuleName: moduleName // Name of Module to display in title of Library Files Page
      }
    };

    console.log('Assign Nav Extras', navigationExtras);

    this.router.navigate(['tabs/tabMenu/LibraryRouter', 'LibraryFiles'], navigationExtras);
  }
}
