import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegisterPage } from './register.page';
import { AuthService } from 'src/services/auth/auth.service';
// import { OneSignal } from '@ionic-native/onesignal/ngx';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: RegisterPage }])
  ],
  providers: [
    AuthService
  ],
  declarations: [RegisterPage]
})
export class RegisterPageModule {}
