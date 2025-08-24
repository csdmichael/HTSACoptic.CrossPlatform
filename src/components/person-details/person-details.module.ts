
import {NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { PersonDetailsComponent } from '../person-details/person-details.component';
import { CommonModule } from '@angular/common';

@NgModule({
    declarations: [
        PersonDetailsComponent
    ],
    exports: [
        PersonDetailsComponent
    ],
    imports: [
        CommonModule
    ],
    schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})

export class PersonDetailsModule {
}
