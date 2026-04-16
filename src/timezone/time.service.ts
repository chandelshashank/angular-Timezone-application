// time.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TimeService {
  private apiKey = 'XWSLLPX5RMIZ';

  constructor(private http: HttpClient) {}

  getEuropeanTimeZones(): Observable<any> {
    return this.http.get(
      `https://api.timezonedb.com/v2.1/list-time-zone?key=${this.apiKey}&format=json`
    );
  }

  getCurrentTime(zone: string): Observable<any> {
    return this.http.get(
      `https://api.timezonedb.com/v2.1/get-time-zone?key=${this.apiKey}&format=json&by=zone&zone=${zone}`
    );
  }
}

