---
title: "How to Calculate Work Hours (Including Decimal Hours & Breaks)"
seoTitle: "How to Calculate Work Hours & Decimal Hours"
description: "How to calculate work hours from clock-in and clock-out times: subtract the times, take off breaks, and convert minutes to decimal hours for payroll. With examples."
pubDate: 2026-11-30
updatedDate: 2026-11-30
archetype: how-to
tools: ["/productivity/timesheet-calculator/"]
keywords:
  - how to calculate work hours
  - timesheet calculator
  - decimal hours
  - work hours calculator
  - minutes to decimal hours
  - calculate hours worked
heroImage: /blog/calculate-work-hours-guide.png
heroAlt: "Clock-in and clock-out times minus a break converted to decimal hours for a timesheet"
faqs:
  - q: "How do I calculate hours worked?"
    a: "Subtract the start time from the end time, then subtract any unpaid break. For 9:00 to 17:00 with a 30-minute break: 8 hours minus 0.5 hours = 7.5 hours. A timesheet calculator does this for each day and totals the week for you."
  - q: "How do I convert minutes to decimal hours?"
    a: "Divide the minutes by 60. So 30 minutes is 30 ÷ 60 = 0.5 hours, 15 minutes is 0.25, and 45 minutes is 0.75. This matters because payroll uses decimal hours: 8 hours 30 minutes is 8.5, not 8.30."
  - q: "Why does payroll use decimal hours instead of hours and minutes?"
    a: "Because pay is hours times an hourly rate, and you cannot cleanly multiply a rate by '8 hours 30 minutes'. Converting to decimal (8.5) lets you multiply directly: 8.5 hours times $20 = $170. Treating 8:30 as 8.30 would underpay, since 30 minutes is 0.5, not 0.30."
  - q: "How do I calculate hours for an overnight shift?"
    a: "When the end time is earlier than the start time, the shift crosses midnight, so add 24 hours to the end before subtracting. A 22:00 to 06:00 shift is (06:00 + 24h) − 22:00 = 8 hours. A good timesheet calculator handles this automatically."
  - q: "Do I subtract lunch breaks from work hours?"
    a: "Unpaid breaks, yes, subtract them from the total. Paid breaks are not subtracted. Most timesheets record the unpaid break (often 30 or 60 minutes) and deduct it from the gross time between clock-in and clock-out."
  - q: "How do I calculate pay from hours worked?"
    a: "Multiply total decimal hours by your hourly rate. 38.5 hours at $18/hour is 38.5 × 18 = $693 gross (before tax and deductions). A timesheet calculator with a rate field does this for you."
  - q: "Is a timesheet calculator accurate?"
    a: "Yes, as long as the clock times and breaks are entered correctly. It applies the exact arithmetic, subtracting times, handling midnight crossings, deducting breaks and converting to decimal, without the rounding errors people make by hand."
draft: false
---

**To calculate work hours, subtract the start time from the end time, subtract any unpaid break, and convert the result to decimal hours for payroll.** For a 9:00 to 17:00 day with a 30-minute lunch, that is 8 hours minus 0.5 = **7.5 hours**. The one rule people get wrong is the conversion: 30 minutes is **0.5** hours, not 0.30, so "8 hours 30 minutes" is **8.5** on a payslip. Add each day, convert to decimal, and multiply by your rate for pay. Do a whole week instantly with the [Timesheet Calculator](/productivity/timesheet-calculator/).

<aside class="key-takeaways">
<p class="kt-title">⚡ Key takeaways</p>
<ul>
<li><strong>Hours = end time − start time − unpaid break</strong></li>
<li><strong>Minutes to decimal:</strong> divide by 60 (30 min = 0.5, 15 min = 0.25)</li>
<li><strong>Payroll uses decimal hours:</strong> 8h 30m = <strong>8.5</strong>, not 8.30</li>
<li><strong>Overnight shifts:</strong> add 24h to the end time before subtracting</li>
<li><strong>Pay = total decimal hours × hourly rate</strong> (gross)</li>
<li><strong>Subtract unpaid breaks only</strong>, not paid ones</li>
</ul>
</aside>

<figure>
<img src="/blog/infographic-work-hours.svg" alt="9:00 to 17:00 minus a 30 minute break equals 7.5 decimal hours, with minutes-to-decimal conversions" width="1200" height="680" loading="lazy" />
<figcaption>Subtract the times, take off the break, convert to decimal.</figcaption>
</figure>

## The basic calculation

Working out hours for one day is three small steps:

1. **End time minus start time.** 9:00 to 17:00 is 8 hours.
2. **Subtract the unpaid break.** A 30-minute lunch leaves 7 hours 30 minutes.
3. **Convert to decimal.** 7 hours 30 minutes becomes 7.5 hours.

Do that for each day and add them up for the week. The [Timesheet Calculator](/productivity/timesheet-calculator/) does all of it, per day and total, as you type.

## Minutes to decimal hours: the part people get wrong

This is the single biggest source of timesheet errors, so it is worth being precise. **To convert minutes to decimal hours, divide by 60:**

| Minutes | Decimal hours |
|---|---|
| 15 | 0.25 |
| 20 | 0.33 |
| 30 | 0.50 |
| 40 | 0.67 |
| 45 | 0.75 |
| 60 | 1.00 |

So "8 hours and 30 minutes" is **8.5**, not 8.30. Writing 8.30 and multiplying by a pay rate underpays by the difference between 0.5 and 0.30 of an hour, every single day. Payroll runs on decimal hours precisely so the multiplication works cleanly.

## Why payroll uses decimal hours

Pay is **hours times rate**. You cannot usefully multiply a rate by "8 hours 30 minutes", but you can multiply by 8.5. Converting to decimal turns an awkward time into a plain number you can calculate with:

> 8.5 hours × $20/hour = $170

That is why timesheets, invoices and payroll systems all work in decimal hours, and why this calculator shows your total both ways (as a decimal for pay, and as hours and minutes for a human sanity check).

## Overnight shifts

If someone clocks in at 22:00 and out at 06:00, naive subtraction gives a negative number. The shift **crossed midnight**, so you add 24 hours to the end time before subtracting:

> (06:00 + 24h) − 22:00 = 30:00 − 22:00 = **8 hours**

A good timesheet calculator detects this automatically: when the end time is earlier than the start, it assumes the next day. The [Timesheet Calculator](/productivity/timesheet-calculator/) handles overnight shifts for you.

## Breaks: paid vs unpaid

Only **unpaid** breaks come off the total. If your lunch is unpaid, subtract it; if a break is paid, leave it in. Most timesheets record the unpaid break in minutes (commonly 30 or 60) and deduct it from the gross time between clock-in and clock-out. Be consistent, mixing paid and unpaid breaks is a common way timesheets drift from actual pay.

## Turning hours into pay

Once you have total decimal hours, pay is simple:

> **Gross pay = total decimal hours × hourly rate**

For 38.5 hours at $18/hour: 38.5 × 18 = **$693 gross**. Remember that is *gross*, before tax, insurance and other deductions, so take-home will be lower. Overtime, if it applies, is usually paid at a higher multiple (often 1.5×) for hours beyond a threshold, which you would calculate separately.

## A worked week

| Day | In | Out | Break | Hours |
|---|---|---|---|---|
| Mon | 09:00 | 17:00 | 30m | 7.5 |
| Tue | 09:00 | 17:30 | 30m | 8.0 |
| Wed | 08:30 | 16:30 | 30m | 7.5 |
| Thu | 09:00 | 18:00 | 60m | 8.0 |
| Fri | 09:00 | 15:00 | 30m | 5.5 |
| | | | **Total** | **36.5 hours** |

At $20/hour that is 36.5 × 20 = **$730 gross**. The calculator produces this table and total automatically, no mental arithmetic and no decimal-conversion slips.

## Calculate your hours

Working out hours comes down to three moves and one rule: subtract end from start, take off unpaid breaks, and convert minutes to decimal by dividing by 60, so 30 minutes is 0.5, not 0.30. Add the days, multiply by your rate, and you have your pay.

Skip the arithmetic with the [Timesheet Calculator](/productivity/timesheet-calculator/): enter each day's times and break, and it totals your hours (decimal and hours-and-minutes) and your pay, handling overnight shifts, all in your browser. It is part of the [productivity toolkit](/productivity/) alongside the [stopwatch](/productivity/stopwatch/) and [countdown timer](/productivity/countdown-timer/).
