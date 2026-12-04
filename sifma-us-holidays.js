/*
 * SIFMA U.S. fixed-income holiday recommendations, 2015-2027.
 * Declarative runtime data for local file:// use. Do not add executable behavior.
 * Source and review metadata are embedded below.
 */
(function (root) {
  "use strict";
  const calendar = {
  "schemaVersion": 1,
  "calendarId": "SIFMA-US-FIXED-INCOME",
  "publisher": "Securities Industry and Financial Markets Association (SIFMA)",
  "market": "U.S. dollar-denominated fixed-income securities",
  "timeZone": "America/New_York",
  "coverage": {
    "firstDate": "2015-01-01",
    "lastDate": "2027-12-31",
    "firstYear": 2015,
    "lastYear": 2027
  },
  "source": {
    "archiveTitle": "U.S. Holiday Archive - SIFMA",
    "archiveUrl": "https://www.sifma.org/resources/guides-playbooks/us-holiday-archive",
    "currentTitle": "Holiday Schedule - SIFMA",
    "currentUrl": "https://www.sifma.org/resources/guides-playbooks/holiday-schedule",
    "reviewedDate": "2026-12-04"
  },
  "notes": [
    "Recommendations are advisory and may change due to market conditions.",
    "Early closes do not suppress a SOFR publication unless the New York Fed states otherwise.",
    "The dashboard uses full-close events only when calculating the next publication day.",
    "2015, 2021, 2023, and 2026 Good Friday are represented as early-close-only per the published SIFMA schedules.",
    "2017 and 2023 have no Veterans Day full-close event because the published archive lists no recommendation for those Saturday holidays."
  ],
  "events": [
    {
      "date": "2015-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-01-19",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-02-16",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-04-03",
      "holiday": "Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "12:00",
      "note": "Early close only; no full-close recommendation.",
      "sourceSet": "archive"
    },
    {
      "date": "2015-05-22",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2015-05-25",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-07-02",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2015-07-03",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-09-07",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-10-12",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-11-26",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-11-27",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2015-12-24",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2015-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2015-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2016-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-01-18",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-02-15",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-03-24",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2016-03-25",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-05-27",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2016-05-30",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-07-01",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2016-07-04",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-09-05",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-10-10",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-11-24",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2016-11-25",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2016-12-23",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2016-12-26",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-01-02",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-01-16",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-02-20",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-04-13",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2017-04-14",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-05-26",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2017-05-29",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-07-03",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2017-07-04",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-09-04",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-10-09",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-11-23",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2017-11-24",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2017-12-22",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2017-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-01-15",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-02-19",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-03-29",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2018-03-30",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-05-25",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2018-05-28",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-07-03",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2018-07-04",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-09-03",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-10-08",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-11-12",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-11-22",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-11-23",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2018-12-24",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2018-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2018-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2019-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-01-21",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-02-18",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-04-18",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2019-04-19",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-05-24",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2019-05-27",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-07-03",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2019-07-04",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-09-02",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-10-14",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-11-28",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-11-29",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2019-12-24",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2019-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2019-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2020-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-01-20",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-02-17",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-04-09",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2020-04-10",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-05-22",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2020-05-25",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-07-02",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2020-07-03",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-09-07",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-10-12",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-11-26",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-11-27",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2020-12-24",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2020-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2020-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2021-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-01-18",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-02-15",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-04-02",
      "holiday": "Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "12:00",
      "note": "Early close only; no full-close recommendation.",
      "sourceSet": "archive"
    },
    {
      "date": "2021-05-28",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2021-05-31",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-07-02",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2021-07-05",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-09-06",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-10-11",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-11-25",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-11-26",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2021-12-23",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2021-12-24",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2021-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2022-01-17",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-02-21",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-04-14",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2022-04-15",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-05-27",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2022-05-30",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-06-20",
      "holiday": "Juneteenth",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-07-01",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2022-07-04",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-09-05",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-10-10",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-11-24",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2022-11-25",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2022-12-23",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2022-12-26",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-01-02",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-01-16",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-02-20",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-04-07",
      "holiday": "Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "12:00",
      "note": "Early close only; no full-close recommendation.",
      "sourceSet": "archive"
    },
    {
      "date": "2023-05-26",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2023-05-29",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-06-19",
      "holiday": "Juneteenth",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-07-03",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2023-07-04",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-09-04",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-10-09",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-11-23",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2023-11-24",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2023-12-22",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2023-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-01-15",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-02-19",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-03-28",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2024-03-29",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-05-24",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2024-05-27",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-06-19",
      "holiday": "Juneteenth",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-07-03",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2024-07-04",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-09-02",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-10-14",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-11-28",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-11-29",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2024-12-24",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2024-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2024-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2025-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-01-20",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-02-17",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-04-17",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2025-04-18",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-05-23",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2025-05-26",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-06-19",
      "holiday": "Juneteenth",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-07-03",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2025-07-04",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-09-01",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-10-13",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-11-27",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-11-28",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2025-12-24",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2025-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "archive"
    },
    {
      "date": "2025-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "archive"
    },
    {
      "date": "2026-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-01-19",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-02-16",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-04-03",
      "holiday": "Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "12:00",
      "note": "Early close only; no full-close recommendation.",
      "sourceSet": "current"
    },
    {
      "date": "2026-05-22",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2026-05-25",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-06-19",
      "holiday": "Juneteenth",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-07-02",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2026-07-03",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-09-07",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-10-12",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-11-26",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-11-27",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2026-12-24",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2026-12-25",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2026-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2027-01-01",
      "holiday": "New Year's Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-01-18",
      "holiday": "Martin Luther King Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-02-15",
      "holiday": "Presidents Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-03-25",
      "holiday": "Day before Good Friday",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2027-03-26",
      "holiday": "Good Friday",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-05-28",
      "holiday": "Friday before Memorial Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2027-05-31",
      "holiday": "Memorial Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-06-18",
      "holiday": "Juneteenth",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-07-02",
      "holiday": "Day before U.S. Independence Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2027-07-05",
      "holiday": "U.S. Independence Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-09-06",
      "holiday": "Labor Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-10-11",
      "holiday": "Columbus Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-11-11",
      "holiday": "Veterans Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-11-25",
      "holiday": "Thanksgiving Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-11-26",
      "holiday": "Day after Thanksgiving",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2027-12-23",
      "holiday": "Day before Christmas Day",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    },
    {
      "date": "2027-12-24",
      "holiday": "Christmas Day",
      "recommendation": "full-close",
      "sourceSet": "current"
    },
    {
      "date": "2027-12-31",
      "holiday": "New Year's Eve",
      "recommendation": "early-close",
      "closeTimeEastern": "14:00",
      "sourceSet": "current"
    }
  ]
}
  ;
  Object.freeze(calendar.coverage);
  Object.freeze(calendar.source);
  calendar.notes.forEach(Object.freeze);
  calendar.events.forEach(Object.freeze);
  Object.freeze(calendar.notes);
  Object.freeze(calendar.events);
  root.SIFMA_US_HOLIDAYS = Object.freeze(calendar);
})(window);
