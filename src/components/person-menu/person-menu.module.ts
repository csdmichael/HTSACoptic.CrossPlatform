
import {NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { PersonMenuComponent } from '../person-menu/person-menu.component';
import { CommonModule } from '@angular/common';

@NgModule({
    declarations: [
        PersonMenuComponent
    ],
    exports: [
        PersonMenuComponent
    ],
    imports: [
        CommonModule
    ],
    schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})

export class PersonMenuModule {
}