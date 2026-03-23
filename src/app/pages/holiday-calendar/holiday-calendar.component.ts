import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HolidayService } from '../../core/services/holiday.service';
import { Holiday } from '../../core/models/holiday.model';

@Component({
  selector: 'app-holiday-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './holiday-calendar.component.html',
  styleUrls: ['./holiday-calendar.component.css']
})
export class HolidayCalendarComponent implements OnInit {

  holidays: Holiday[] = [];

  currentMonth = new Date().getMonth();
  currentYear = new Date().getFullYear();

  daysInMonth: Date[] = [];

  months = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  constructor(private holidayService: HolidayService) {}

  ngOnInit(): void {

    this.holidayService.loadHolidays().subscribe(data => {

      this.holidays = data;

      this.holidayService.setHolidays(data);

      this.generateCalendar();

    });

  }



generateCalendar() {

  this.daysInMonth = [];

  const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1);
  const lastDayOfMonth = new Date(this.currentYear, this.currentMonth + 1, 0);

  const startDay = firstDayOfMonth.getDay(); // weekday index

  // add empty slots before the first day
  for (let i = 0; i < startDay; i++) {
    this.daysInMonth.push(null as any);
  }

  // add actual days
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    this.daysInMonth.push(
      new Date(this.currentYear, this.currentMonth, i)
    );
  }

}

  nextMonth() {

    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }

    this.generateCalendar();

  }

  prevMonth() {

    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }

    this.generateCalendar();

  }

  isWeekend(date: Date) {

    return this.holidayService.isWeekend(date);

  }

  isHoliday(date: Date) {

    return this.holidayService.isHoliday(date);

  }



getHolidayDescription(date: Date): string {

  const formatted =
    date.getFullYear() + '-' +
    String(date.getMonth() + 1).padStart(2,'0') + '-' +
    String(date.getDate()).padStart(2,'0');

  const holiday = this.holidays.find(
    h => h.holidayDate === formatted
  );

  return holiday ? holiday.description : '';

}


}