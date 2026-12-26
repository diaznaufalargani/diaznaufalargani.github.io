/* English chart data. Generated from ../grafik.js by the site builder. */
const GRAFIK = {
  bnpl: [
    { n: 'Credit score', t: 'Risk drops sharply above a score of 550', u: 'Percentage of users who defaulted', f: 1, z: '%',
      d: [['300–350', 51.7, 1, '3,345 users'], ['351–450', 46.6, 1, '2,753 users'], ['451–550', 48.7, 1, '1,717 users'], ['551–650', 8.3, 0, '1,471 users'], ['651–850', 6.5, 0, '1,059 users']],
      r: 'The first three groups are almost equally risky, so a cut-off at 550 is more useful than weighing every rise in score.' },
    { n: 'Late payment', t: 'Risk jumps after 15 days late', u: 'Percentage of users who defaulted, by days late', f: 1, z: '%',
      d: [['0–5 days', 28.3, 0, '4,205 users'], ['6–10 days', 31.2, 0, '1,774 users'], ['11–15 days', 36.3, 0, '2,433 users'], ['16–20 days', 72.5, 1, '1,499 users'], ['Over 20 days', 75.6, 1, '434 users']],
      r: 'Reminders to active customers should go out before day 15.' },
    { n: 'Occupation', t: 'Students and the unemployed default most often', u: 'Percentage of users who defaulted, by occupation', f: 1, z: '%',
      d: [['Unemployed', 48.7, 1, '2,632 users'], ['Student', 48.6, 1, '2,531 users'], ['Employee', 32.7, 0, '2,632 users'], ['Self-employed', 26.2, 0, '2,550 users']],
      r: 'Occupation also separates risk, but not as sharply as credit score.' },
    { n: 'Model test', t: 'Model scores fall without payment history', u: 'ROC AUC on 3,104 test rows, where 0.5 equals guessing and 1 is perfect', f: 2, s: ['With payment history', 'Application data only'], m: 1,
      d: [['Decision tree', 0.76, 0.683], ['Naive Bayes', 0.73, 0.655]],
      r: 'Payment history does not exist when someone first applies, so the second number is the one to use for judging applicants.' }
  ],
  suryahub: [
    { n: 'Membership', t: 'Members spend less on average', u: 'Average spending per transaction, million rupiah', f: 2, a: 'Rp',
      d: [['Non-member', 4.38, 0, '244 transactions'], ['Member', 4.1, 1, '256 transactions']],
      r: 'The gap is 6.2%, but it could still be chance.' },
    { n: 'Discount', t: 'Discounts go with smaller purchases among non-members', u: 'Average spending per transaction, million rupiah', f: 2, a: 'Rp', s: ['Non-member', 'Member'],
      d: [['No discount', 4.67, 4.02], ['With discount', 4.08, 4.18]],
      r: 'This pattern is a lead for an A/B test. The data so far does not prove cause and effect.' },
    { n: 'Channel', t: 'Cross-channel buyers spend slightly more', u: 'Average spending per transaction, million rupiah', f: 2, a: 'Rp',
      d: [['Mixed', 4.46, 1, '173 transactions'], ['Store', 4.14, 0, '160 transactions'], ['Online', 4.1, 0, '167 transactions']],
      r: 'The difference between channels is not significant (p = 0.20).' },
    { n: 'City', t: 'Spending is nearly the same across cities', u: 'Average spending per transaction, million rupiah', f: 2, a: 'Rp',
      d: [['Makassar', 4.43, 1, '95 transactions'], ['Medan', 4.34, 0, '78 transactions'], ['Bandung', 4.22, 0, '82 transactions'], ['Surabaya', 4.18, 0, '78 transactions'], ['Jakarta', 4.15, 0, '90 transactions'], ['Papua', 4.06, 0, '77 transactions']],
      r: 'With p = 0.87, there is no basis yet for targeting promotions by city alone.' }
  ],
  digipeople: [
    { n: 'Before and after', t: 'Impossible values push averages off the scale', u: 'Column averages in the raw and cleaned data', f: 2, s: ['Raw data', 'Cleaned data'],
      d: [['Technical skill', 24.55, 2.79], ['Job level', 17.48, 2.06], ['Performance', 16.21, 3.16], ['Teamwork', 10.72, 2.71], ['Job involvement', 10, 2.75]],
      r: 'The highest valid value is only 4 or 5. Without cleaning, the dashboard would show an average of 24.55.' },
    { n: 'Repaired columns', t: 'Home city and gender needed the most repairs', u: 'Number of cells repaired, top 10 of 19 columns', f: 0,
      d: [['Home city', 25, 1], ['Gender', 24, 1], ['Performance rating', 19, 0], ['Distance from home', 17, 0], ['Total years worked', 13, 0], ['Technical skill', 12, 0], ['Training last year', 12, 0], ['Education field', 9, 0], ['Job level', 9, 0], ['Number of employers', 9, 0]],
      r: '200 cells in total, about 1% of the whole file, but spread over 19 of 27 columns.' },
    { n: 'Home city', t: 'Automatic filling inflated the figure for Madiun', u: 'Number of employees per city in the cleaned data, top five cities', f: 0,
      d: [['Madiun', 97, 1, '72 in the raw data'], ['Probolinggo', 67, 0], ['Gresik', 64, 0], ['Kediri', 64, 0], ['Pasuruan', 61, 0]],
      r: 'Of the 97 employees, 25 come from filling. I now recommend an "Unknown" label for cases like this.' },
    { n: 'Job level', t: 'Most employees are in the two lowest levels', u: 'Number of employees per job level', f: 0,
      d: [['Level 1', 271, 1], ['Level 2', 268, 1], ['Level 3', 114, 0], ['Level 4', 48, 0], ['Level 5', 34, 0]],
      r: 'Levels 1 and 2 hold 73% of employees, so their career paths matter most.' }
  ],
  forecast: [
    { n: '2025 test', t: 'The forecast follows the ups and downs of 2025 sales', u: 'Cups sold per month', f: 0, g: 'garis', s: ['Actual sales', 'Holt-Winters forecast'],
      d: [['Jan', 4624, 4829], ['Feb', 4021, 4432], ['Mar', 4996, 4922], ['Apr', 4814, 4823], ['May', 5270, 5233], ['Jun', 5440, 5391], ['Jul', 5731, 5879], ['Aug', 5426, 5401], ['Sep', 4927, 5132], ['Oct', 5153, 5358], ['Nov', 5276, 5468], ['Dec', 6298, 6324]],
      r: 'The largest error is in February, when the forecast was 411 cups too high. The model was trained on 2021 to 2024 data.' },
    { n: 'Method', t: 'Holt-Winters is the most accurate of three methods', u: 'Average error (MAPE) in 2025, where smaller is better', f: 1, z: '%',
      d: [['Holt-Winters', 2.8, 1, 'Off by 132 cups per month'], ['3-month average', 8.3, 0, 'Off by 409 cups per month'], ['Same month last year', 8.5, 0, 'Off by 438 cups per month']],
      r: 'The two simple methods capture only trend or season, while Holt-Winters captures both.' },
    { n: '2026 orders', t: 'December needs the most coffee beans', u: 'Bean demand per month including reserve, kilograms', f: 0, z: ' kg',
      d: [['January', 97.4, 0], ['February', 89.2, 0], ['March', 100, 0], ['April', 98, 0], ['May', 105.7, 0], ['June', 108.7, 0], ['July', 117, 0], ['August', 108.8, 0], ['September', 102.9, 0], ['October', 107.1, 0], ['November', 109.2, 0], ['December', 125.6, 1]],
      r: 'The calculation: forecast cups × 18 grams, plus a 2.8% reserve.' },
    { n: 'Day', t: 'Saturday is the busiest day, Tuesday the quietest', u: 'Sales compared with a normal day (1.00 = normal day)', f: 2,
      d: [['Monday', 0.92, 0], ['Tuesday', 0.89, 0], ['Wednesday', 0.94, 0], ['Thursday', 0.98, 0], ['Friday', 1.08, 0], ['Saturday', 1.18, 1], ['Sunday', 1.12, 1]],
      r: 'Saturday sells about 32% more than Tuesday. Staff schedules can follow this pattern.' }
  ],
  nangkau: [
    { n: 'Source of growth', t: 'Prices went up, units sold went down', u: 'Change from 2021 to 2023', f: 1, z: '%', p: 1,
      d: [['Units sold', -2.6, 1], ['Revenue per unit', 4.1, 0], ['Total revenue', 1.4, 0]],
      r: 'A report that shows only revenue would call this growth, even though demand fell slightly.' },
    { n: 'By product', t: 'Only espresso sold more', u: 'Change in units sold from 2021 to 2023', f: 1, z: '%', p: 1,
      d: [['Espresso', 0.9, 1, '13,135 to 13,248 units'], ['Croissant', -2.1, 0, '7,113 to 6,964 units'], ['Cappuccino', -2.2, 0, '13,394 to 13,097 units'], ['Latte', -2.6, 0, '13,411 to 13,062 units'], ['Donut', -4.7, 0, '7,699 to 7,339 units'], ['Americano', -5.4, 0, '13,504 to 12,770 units']],
      r: 'The decline is spread over five products, so one weak menu item is probably not the cause.' },
    { n: 'Discount simulation', t: 'A 10% discount breaks even if units rise about 11%', u: 'Change in revenue if prices are cut by 10%', f: 1, z: '%', p: 1,
      d: [['Units unchanged', -10, 0], ['Units up 5%', -5.5, 0], ['Units up 10%', -1, 0], ['Units up 15%', 3.5, 1], ['Units up 20%', 8, 1]],
      r: 'Break-even point: 1 ÷ 0.9 = 1.11. Product costs are not available, so profit could fall even if revenue rises.' }
  ],
  suryamart: [
    { n: 'Social media', t: 'Spending rises with each level of social media influence', u: 'Average spending per customer, million rupiah', f: 2, a: 'Rp',
      d: [['None', 4.07, 0, '247 customers'], ['Low', 4.22, 0, '249 customers'], ['Medium', 4.34, 0, '236 customers'], ['High', 4.41, 1, '268 customers']],
      r: 'The pattern is promising, but the 95% confidence interval still touches zero (−0.4% to +16.8%).' },
    { n: 'Total by city', t: 'Bandung leads in total purchases', u: 'Number of purchases per city', f: 0,
      d: [['Bandung', 1260, 1, '180 customers'], ['Makassar', 1195, 0, '177 customers'], ['Jakarta', 1122, 0, '171 customers'], ['Surabaya', 1117, 0, '167 customers'], ['Medan', 1068, 0, '151 customers'], ['Papua', 1009, 0, '154 customers']],
      r: 'Bandung also has the most customers. Compare it with the "Per customer" button.' },
    { n: 'Per customer', t: 'Medan buys most often per customer', u: 'Average number of purchases per customer', f: 2,
      d: [['Medan', 7.07, 1, '151 customers'], ['Bandung', 7, 0, '180 customers'], ['Makassar', 6.75, 0, '177 customers'], ['Surabaya', 6.69, 0, '167 customers'], ['Jakarta', 6.56, 0, '171 customers'], ['Papua', 6.55, 0, '154 customers']],
      r: 'The ranking changes once the number of customers is taken into account. The difference between cities is not significant (p = 0.61).' }
  ],
  sentimen: [
    { n: 'Label changes', t: 'Neutral labels fell from 143 to 19', u: 'Number of reviews per label', f: 0, s: ['First word list', 'Expanded word list'],
      d: [['Positive', 51, 174], ['Neutral', 143, 19], ['Negative', 3, 4]],
      r: 'The first word list was almost entirely Indonesian, while most of the reviews were in English.' },
    { n: 'Topics', t: 'Coffee and atmosphere come up most often', u: 'Number of reviews that mention the topic, out of 197', f: 0,
      d: [['Coffee and drinks', 99, 1], ['Place and atmosphere', 94, 1], ['Service', 76, 0], ['Food', 71, 0], ['Price', 34, 0], ['Parking and space', 31, 0]],
      r: 'Parking is mentioned in 31 reviews and 29 of them are labeled positive, so the complaints are easy to miss.' }
  ],
  pelatihan: [
    { n: 'Training outcome', t: 'USD 776 thousand went to training that was not passed or finished', u: 'Training cost by outcome, thousand US dollars', f: 0, a: 'USD ',
      d: [['Completed', 416, 0, '737 employees'], ['Passed', 398, 0, '709 employees'], ['Not completed', 404, 1, '731 employees'], ['Failed', 372, 1, '668 employees']],
      r: 'Cost per person is almost the same for every outcome, so savings come from the completion rate.' },
    { n: 'Program', t: 'Technical Skills has the lowest pass rate', u: 'Percentage of participants who completed or passed', f: 1, z: '%',
      d: [['Communication Skills', 54.3, 0, '633 participants'], ['Customer Service', 53.5, 0, '540 participants'], ['Leadership Development', 53.1, 0, '544 participants'], ['Project Management', 47.7, 1, '585 participants'], ['Technical Skills', 45.1, 1, '543 participants']],
      r: 'The difference between programs is significant (p = 0.004), so the bottom two should be reviewed first.' },
    { n: 'Satisfaction', t: 'The highest and lowest scores come from small divisions', u: 'Average satisfaction, scale of 1 to 5, selected divisions', f: 2,
      d: [['Safety', 3.5, 1, '8 people'], ['Technology / IT', 3.38, 0, '21 people'], ['Field Operations', 2.99, 0, '747 people'], ['General Construction', 2.97, 0, '474 people'], ['Wireless', 2.66, 0, '32 people'], ['Corporate Operations', 2.5, 1, '2 people']],
      r: 'Safety has only 8 people and Corporate Operations 2. Large divisions sit around 3.0.' }
  ]
};
