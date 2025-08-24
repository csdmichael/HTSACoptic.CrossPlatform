// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  appVersionNumber: '4.2',
  appReleaseDate: '2019-12-11',

  production: true,
  oneSignalAppId: '6a1e7d32-2750-4f0a-bf41-6e4044ea1095',
  googleProjectNum: '684967584325',
  platformInfo: 'android',

  donationURL: 'https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=Q293SSEF2BSDQ&currency_code=USD&source=url',

  apisURL2: 'https://htsaapi-dev.azurewebsites.net',
  apisURL: 'https://htsaapi.azurewebsites.net',
  apisURL0: 'http://localhost:5885',

  cloudStorageURL: 'https://cpgpstorage.blob.core.windows.net',
  fileStorageURL: 'https://cpgpstorage.file.core.windows.net',
  storageSASToken: 'sv=2018-03-28&ss=f&srt=sco&sp=rl&se=2025-10-03T15:11:07Z&st=2019-10-03T07:11:07Z&spr=https&sig=vJ1AjH%2Fr6Du4nkD2%2BGn1S4n7Ib59tr679wnrQPDjats%3D',

  adMobAndroidUnitId: 'ca-app-pub-8045870343802023/6727225188',
  adMobIosUnitId: 'ca-app-pub-8045870343802023/9708611749',

  iosAppUrl: 'https://apps.apple.com/us/app/htsa-coptic/id1466004946?ls=1',
  androidAppUrl: 'https://play.google.com/store/apps/details?id=org.htsacoptic.app',

  defChurchId: 'USCTCHES'
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
