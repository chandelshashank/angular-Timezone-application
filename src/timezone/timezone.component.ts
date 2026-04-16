// timezone.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { TimeService } from './time.service';

@Component({
  selector: 'app-timezone',
  templateUrl: './timezone.component.html',
  styleUrls: ['./timezone.component.css']
})
export class TimezoneComponent implements OnInit, OnDestroy {
  europeanTimeZones: any[] = [];
  selectedTimeZone: string = '';
  currentTime: string = '';

  private timerSubscription!: Subscription;

  constructor(private timeService: TimeService) {}

  ngOnInit(): void {
    this.loadTimeZones();
  }

  loadTimeZones(): void {
    this.timeService.getEuropeanTimeZones().subscribe((response) => {
      if (response.status === 'OK') {
        this.europeanTimeZones = response.zones.filter(
          (zone: any) => zone.zoneName.startsWith('Europe/')
        );

        if (this.europeanTimeZones.length > 0) {
          this.selectedTimeZone = this.europeanTimeZones[0].zoneName;
          this.startTimeUpdates();
        }
      }
    });
  }

  onTimeZoneChange(): void {
    this.startTimeUpdates();
  }

  startTimeUpdates(): void {
    // Stop previous timer if exists
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }

    // Fetch immediately
    this.fetchCurrentTime();

    // Refresh every 5 seconds
    this.timerSubscription = interval(5000).subscribe(() => {
      this.fetchCurrentTime();
    });
  }

  fetchCurrentTime(): void {
    if (!this.selectedTimeZone) return;

    this.timeService.getCurrentTime(this.selectedTimeZone).subscribe((response) => {
      if (response.status === 'OK') {
        this.currentTime = response.formatted;
      }
    });
  }

  ngOnDestroy(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }
}