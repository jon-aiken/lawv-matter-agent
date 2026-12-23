// All names, organisations and documents in this file are fictional.
export const matter = {
  title: 'Harbour Studio and Northstar Digital',
  description: 'A fictional dispute about a software project and an unpaid invoice.',
  people: [
    { name: 'Maya Reed', role: 'Founder, Harbour Studio (client)' },
    { name: 'Alex Stone', role: 'Director, Northstar Digital (agency)' },
  ],
  documents: [
    { ref: 'D1', title: 'Signed project agreement', date: '2026-02-10', text: 'Northstar will build a booking application for Harbour for £12,000. The parties will agree a delivery plan after Harbour supplies the required content. The agreement does not state a fixed completion date.' },
    { ref: 'D2', title: 'Email from Alex to Maya', date: '2026-03-02', text: 'We are aiming for 1 June, provided the booking content reaches us by 1 April. We will confirm the schedule once we have reviewed it.' },
    { ref: 'D3', title: 'Email from Maya to Alex', date: '2026-03-03', text: 'Thank you for confirming 1 June. We will send the content shortly.' },
    { ref: 'D4', title: 'Northstar invoice', date: '2026-06-15', text: 'Invoice for £4,000, described as the final project milestone. Payment requested within 14 days.' },
    { ref: 'D5', title: 'Notes of Maya’s account', date: '2026-07-01', text: 'Maya says Northstar promised a firm 1 June delivery and that Harbour supplied all required content by 29 March. She says the application remained incomplete when the invoice arrived.' },
    { ref: 'D6', title: 'Notes of Alex’s account', date: '2026-07-02', text: 'Alex says 1 June was conditional, Harbour supplied essential content on 15 April, and the milestone was completed before invoicing.' }
  ],
  assertions: [
    { ref: 'A1', by: 'Maya Reed', topic: 'delivery date', text: '1 June was a firm delivery date.', sources: ['D5'], status: 'disputed' },
    { ref: 'A2', by: 'Alex Stone', topic: 'delivery date', text: '1 June was a conditional target.', sources: ['D6'], status: 'disputed' },
    { ref: 'A3', by: 'Maya Reed', topic: 'content delivery', text: 'All required content was supplied by 29 March.', sources: ['D5'], status: 'disputed' },
    { ref: 'A4', by: 'Alex Stone', topic: 'content delivery', text: 'Essential content was supplied on 15 April.', sources: ['D6'], status: 'disputed' },
    { ref: 'A5', by: 'Maya Reed', topic: 'completion', text: 'The application was incomplete when invoiced.', sources: ['D5'], status: 'disputed' },
    { ref: 'A6', by: 'Alex Stone', topic: 'completion', text: 'The milestone was complete before invoicing.', sources: ['D6'], status: 'disputed' }
  ]
} as const;
