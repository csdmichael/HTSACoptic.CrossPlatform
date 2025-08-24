import { Injectable } from '@angular/core';
import { UserInfo } from 'src/models/regResponse';
import { Storage } from '@ionic/storage';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor(private storage: Storage) { }

  initLocalStorage(userInfo: UserInfo, accessToken: string) {
    localStorage.setItem('ACCESS_TOKEN', accessToken);
    if (userInfo.EXPIRES_IN !== null && userInfo.EXPIRES_IN !== undefined) {
      localStorage.setItem('EXPIRES_IN', userInfo.EXPIRES_IN.toString());
    }
    localStorage.setItem('personId', userInfo.PersonId);
    localStorage.setItem('displayName', userInfo.DisplayName);
    localStorage.setItem('email', userInfo.Email);
    localStorage.setItem('phone', userInfo.Phone);
    localStorage.setItem('role', userInfo.Role);
    localStorage.setItem('hasPic', userInfo.HasPic.toString());
    localStorage.setItem('picFileName', userInfo.PicFileName);
    localStorage.setItem('isAppAdmin', userInfo.IsAppAdmin.toString());
    localStorage.setItem('adminOnChurches', userInfo.AdminOnChurches);
  }

  initDeviceStorage(userInfo: UserInfo, accessToken: string) {
    this.storage.set('ACCESS_TOKEN', accessToken);
    this.storage.set('EXPIRES_IN', userInfo.EXPIRES_IN);
    this.storage.set('personId', userInfo.PersonId);
    this.storage.set('displayName', userInfo.DisplayName);
    this.storage.set('email', userInfo.Email);
    this.storage.set('phone', userInfo.Phone);
    this.storage.set('role', userInfo.Role);
    this.storage.set('hasPic', userInfo.HasPic);
    this.storage.set('picFileName', userInfo.PicFileName);
    this.storage.set('isAppAdmin', userInfo.IsAppAdmin);
    this.storage.set('adminOnChurches', userInfo.AdminOnChurches);
  }

  async clearStorage(): Promise<any> {
    localStorage.removeItem('ACCESS_TOKEN');
    localStorage.removeItem('EXPIRES_IN');
    localStorage.removeItem('personId');
    localStorage.removeItem('displayName');
    localStorage.removeItem('email');
    localStorage.removeItem('phone');
    localStorage.removeItem('role');
    localStorage.removeItem('isAppAdmin');
    localStorage.removeItem('adminOnChurches');

    await this.storage.remove('EXPIRES_IN');
    await this.storage.remove('personId');
    await this.storage.remove('displayName');
    await this.storage.remove('email');
    await this.storage.remove('phone');
    await this.storage.remove('role');
    await this.storage.remove('isAppAdmin');
    await this.storage.remove('adminOnChurches');

    return await this.storage.remove('ACCESS_TOKEN');
  }

  initAllStorage(userInfo: UserInfo, accessToken: string) {
    this.initDeviceStorage(userInfo, accessToken);
    this.initLocalStorage(userInfo, accessToken);
  }

  get(itemName: string): Promise<any> {
    return this.storage.get(itemName);
  }
}
