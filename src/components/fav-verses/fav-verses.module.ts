
import {NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { FavVersesComponent } from '../fav-verses/fav-verses.component';
import { CommonModule } from '@angular/common';

@NgModule({
    declarations: [
        FavVersesComponent
    ],
    exports: [
        FavVersesComponent
    ],
    imports: [
        CommonModule
    ],
    schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})

export class FavVersesModule {
}
