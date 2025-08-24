
import {NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { PeopleListComponent } from '../people-list/people-list.component';
import { CommonModule } from '@angular/common';

@NgModule({
    declarations: [
        PeopleListComponent
    ],
    exports: [
        PeopleListComponent
    ],
    imports: [
        CommonModule
    ],
    schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})

export class PeopleListModule {
}