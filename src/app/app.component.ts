import { Component, inject, VERSION } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subscriber } from 'rxjs';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  name = 'Angular ' + VERSION.major;
  abc: any;

  constructor(private http: HttpClient) {
  }

  ngOnInIt() {
    //pass the region to fetch the timezone
    var obj = this.http.get<any[]>(
      'https://api.timezonedb.com/v2/get-time-zone?key=XWSLLPX5RMIZ&format=json&by=zone&zone=Europe/London'
    );

    //fetech the timestamp
   // obj._subscribe(this.abc);

    //var cuurrentValueforEurpoe = currenttimeobj.map()

    console.log(obj, "resr");
  }
}

function provideHttpClient(): import("@angular/core").Provider {
throw new Error('Function not implemented.');
}
