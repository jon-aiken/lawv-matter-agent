# My matter ontology

Build on the concepts in `vocabulary.csv`. This is a starting sketch: review the broader relationship for delivery date—is a date really a type of claim? Correct it and add your own concepts before extending the graph.

| Class | Meaning | Examples |
|---|---|---|
| Person | Individual making a statement | Maya, Alex |
| Assertion | Attributed statement that can be disputed | A1, A2 |
| Document | Source recording information | D5, D6 |

| Relationship | From | To | Meaning |
|---|---|---|---|
| makes | Person | Assertion | The person makes the statement. |
| recorded_in | Assertion | Document | The source records the statement, not necessarily its truth. |

## Questions to decide

- Which assertions concern the same issue? How would you represent disagreement without making either side true?
- What metadata identifies a document and when it was created?
- What additional classes and relationships would you introduce for organisations, contractual terms or later changes?
