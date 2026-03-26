/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HolidayCalendarComponent } from './holiday-calendar.component';
import { HolidayService } from '../../core/services/holiday.service';
import { of } from 'rxjs';

describe('HolidayCalendarComponent (Jest)', () => {
  let component: HolidayCalendarComponent;
  let fixture: ComponentFixture<HolidayCalendarComponent>;

  let holidayServiceMock: any;

  beforeEach(async () => {

    holidayServiceMock = {
      loadHolidays: jest.fn(),
      setHolidays: jest.fn(),
      isWeekend: jest.fn(),
      isHoliday: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [HolidayCalendarComponent],
      providers: [
        { provide: HolidayService, useValue: holidayServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HolidayCalendarComponent);
    component = fixture.componentInstance;
  });

  // ✅ 1. should create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. ngOnInit loads holidays
  it('should load holidays on init', () => {
    const mockHolidays = [
      { holidayDate: '2026-03-26', description: 'Festival' }
    ];

    holidayServiceMock.loadHolidays.mockReturnValue(of(mockHolidays));

    fixture.detectChanges(); // triggers ngOnInit

    expect(holidayServiceMock.loadHolidays).toHaveBeenCalled();
    expect(component.holidays).toEqual(mockHolidays);
    expect(holidayServiceMock.setHolidays).toHaveBeenCalledWith(mockHolidays);
  });

  // ✅ 3. generateCalendar creates days
  it('should generate calendar days', () => {
    component.currentMonth = 2; // March
    component.currentYear = 2026;

    component.generateCalendar();

    expect(component.daysInMonth.length).toBeGreaterThan(0);
  });

  // ✅ 4. nextMonth logic
  it('should go to next month', () => {
    component.currentMonth = 0; // Jan
    component.currentYear = 2026;

    component.nextMonth();

    expect(component.currentMonth).toBe(1);
    expect(component.currentYear).toBe(2026);
  });

  // ✅ 5. nextMonth year change
  it('should handle year change on nextMonth', () => {
    component.currentMonth = 11; // Dec
    component.currentYear = 2026;

    component.nextMonth();

    expect(component.currentMonth).toBe(0);
    expect(component.currentYear).toBe(2027);
  });

  // ✅ 6. prevMonth logic
  it('should go to previous month', () => {
    component.currentMonth = 5;
    component.currentYear = 2026;

    component.prevMonth();

    expect(component.currentMonth).toBe(4);
  });

  // ✅ 7. prevMonth year change
  it('should handle year change on prevMonth', () => {
    component.currentMonth = 0;
    component.currentYear = 2026;

    component.prevMonth();

    expect(component.currentMonth).toBe(11);
    expect(component.currentYear).toBe(2025);
  });

  // ✅ 8. isWeekend
  it('should check weekend using service', () => {
    const date = new Date();

    holidayServiceMock.isWeekend.mockReturnValue(true);

    const result = component.isWeekend(date);

    expect(result).toBeTruthy();
    expect(holidayServiceMock.isWeekend).toHaveBeenCalledWith(date);
  });

  // ✅ 9. isHoliday
  it('should check holiday using service', () => {
    const date = new Date();

    holidayServiceMock.isHoliday.mockReturnValue(true);

    const result = component.isHoliday(date);

    expect(result).toBeTruthy();
    expect(holidayServiceMock.isHoliday).toHaveBeenCalledWith(date);
  });

  // ✅ 10. getHolidayDescription (found)
  it('should return holiday description if found', () => {
    component.holidays = [
      { holidayDate: '2026-03-26', description: 'Festival' }
    ];

    const date = new Date('2026-03-26');

    const result = component.getHolidayDescription(date);

    expect(result).toBe('Festival');
  });

  // ✅ 11. getHolidayDescription (not found)
  it('should return empty string if no holiday found', () => {
    component.holidays = [];

    const date = new Date('2026-03-26');

    const result = component.getHolidayDescription(date);

    expect(result).toBe('');
  });

});