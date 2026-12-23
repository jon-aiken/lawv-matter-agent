-- Fictional graph: identifiers are stable; rerunning updates nodes and edges.
UPSERT person:maya SET name = 'Maya Reed', role = 'Client representative';
UPSERT person:alex SET name = 'Alex Stone', role = 'Agency representative';
UPSERT assertion:a1 SET ref = 'A1', text = '1 June was a firm delivery date.', status = 'disputed', topic = 'delivery date';
UPSERT assertion:a2 SET ref = 'A2', text = '1 June was a conditional target.', status = 'disputed', topic = 'delivery date';
UPSERT document:d5 SET ref = 'D5', title = 'Notes of Maya’s account', created_date = '2026-07-01', source_type = 'account notes', text = 'Maya says Northstar promised a firm 1 June delivery and that Harbour supplied all required content by 29 March. She says the application remained incomplete when the invoice arrived.';
UPSERT document:d6 SET ref = 'D6', title = 'Notes of Alex’s account', created_date = '2026-07-02', source_type = 'account notes', text = 'Alex says 1 June was conditional, Harbour supplied essential content on 15 April, and the milestone was completed before invoicing.';
RELATE OR UPDATE person:maya->makes:maya_a1->assertion:a1;
RELATE OR UPDATE person:alex->makes:alex_a2->assertion:a2;
RELATE OR UPDATE assertion:a1->recorded_in:a1_d5->document:d5;
RELATE OR UPDATE assertion:a2->recorded_in:a2_d6->document:d6;
