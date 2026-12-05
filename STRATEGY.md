# Strategy — A Poem for the Last Message You Never Sent

## The angle

Most unsent-message poems stage the dramatic moment: the 2 a.m. text,
the apology, the confession. This entry chooses the quieter, later
moment — the thumb-memory that survives the message. The speaker is not
composing anything grand. They type "hey" into a draft folder and watch
the phone betray them: his name still sits at the top of the suggestion
bar, a contact not dialed in eleven months, summoned by muscle memory
rather than decision.

## Carrying the message, not explaining it

The judge's brief asks the poem to make the reader feel the unsent
message rather than explain it. So the poem names what "hey" actually
means, in concrete held-back content: the dog still sleeping on your
side of the couch; a sister playing the recital piece and looking for
you in the third row. The feeling is never labelled "I miss you" — it
is shown as the two sentences the speaker cannot send.

The middle turns on a small mechanical cruelty: "hey" autocorrects to
"he said," and the cursor blinks over a thread frozen in February,
where his last "k" still sits. That single letter does double work —
it was their shared word for goodnight, and it is the exact shape of
the reply the speaker is still hovering over.

## The close

The poem ends with deletion as a learning system: "You delete it. The
suggestion bar learns. Next time, his name is one keypress further
away." The unsent message is not sent, but it is not nothing either —
each deletion trains the phone, and the speaker, to need one more
keypress of effort to reach him. Grief measured in keypress distance
is the poem's original image, and it lands the theme without stating
it.

## Craft choices

- Free verse in three movements (typing / meaning / deleting), line
  breaks placed so each image lands on its own breath.
- Present tense throughout: the unsent message is not past, it recurs
  every time the suggestion bar offers his name.
- Length kept tight (630 characters, well inside the 1–1000 gate):
  the brief says length for its own sake does not count, so every line
  carries either an image or a turn.

## How it was built

The poem was drafted and shaped with AI assistance, then tested
head-to-head against a winner-pattern control poem under the judge's
published brief, in both orders. An early version that left the
held-back message implicit only split the duel; the submitted version
makes the unsent content explicit (the dog, the recital) and won both
orders (margins 2 and 3), and beat its own earlier draft head-to-head
as well. The duel margin is honest rather than overwhelming — this is
a quiet poem, and it wins on the explicitness of what was held back,
not on volume.

## The program

`main.ts` (Node, `node:fs` only, no network) writes the poem to
`entry.txt` in the output directory and verifies the written bytes
match the intended text before exiting.
