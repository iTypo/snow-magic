/**
 * SnowMagic
 *
 * Copyright (C) Roland Spiersch
 * https://www.spiersch.com
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

/**
 * Parses a local date and time.
 */
function parseDateTime(value) {
    const match = String(value).trim().match(
        /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/
    );

    if (!match) {
        return null;
    }

    const [, y, m, d, h, min] = match;

    const year = Number(y);
    const month = Number(m);
    const day = Number(d);
    const hour = Number(h);
    const minute = Number(min);

    if (
        year < 1000 ||
        month < 1 ||
        month > 12 ||
        day < 1 ||
        hour > 23 ||
        minute > 59
    ) {
        return null;
    }

    const daysInMonth = new Date(
        Date.UTC(year, month, 0)
    ).getUTCDate();

    if (day > daysInMonth) {
        return null;
    }

    return `${y}${m}${d}${h}${min}`;
}

/**
 * Returns the current local date and time
 * in the configured timezone.
 */
function getCurrentDateTime(timezone, now) {
    const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        calendar: 'gregory',
        numberingSystem: 'latn',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    });

    const parts = Object.fromEntries(
        formatter.formatToParts(now).map(
            part => [part.type, part.value]
        )
    );

    return (
        parts.year +
        parts.month +
        parts.day +
        parts.hour +
        parts.minute
    );
}

/**
 * Determines whether the current date and time
 * is within the configured snowfall period.
 */
export function isScheduleActive(
    schedule = {},
    now = new Date()
) {
    if (!schedule.enabled) {
        return true;
    }

    const start = parseDateTime(schedule.start);
    const end = parseDateTime(schedule.end);

    if (!start || !end) {
        return false;
    }

    let current;

    try {
        current = getCurrentDateTime(
            schedule.timezone || 'Europe/Berlin',
            now
        );
    } catch {
        return false;
    }

    if (!schedule.repeatYearly) {
        if (start > end) {
            return false;
        }

        return current >= start && current <= end;
    }

    // Ignore the year for recurring periods.
    const recurringStart = start.substring(4);
    const recurringEnd = end.substring(4);
    const recurringCurrent = current.substring(4);

    // Period within the same calendar year.
    if (recurringStart <= recurringEnd) {
        return (
            recurringCurrent >= recurringStart &&
            recurringCurrent <= recurringEnd
        );
    }

    // Period crossing the end of the calendar year.
    return (
        recurringCurrent >= recurringStart ||
        recurringCurrent <= recurringEnd
    );
}
