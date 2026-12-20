# Dubbing review screen: practice problem

A 60-minute React exercise in the style of a practical frontend interview. No algorithms, no libraries: you build a screen against a service you only know from its types.

**Scenario.** Reviewers check machine translations of a video, one segment at a time, and used to do it in a spreadsheet. `starter/App.js` is the first version of the screen. It lists the segments and does nothing else.

## Set up (2 minutes)

1. Open <https://react.new>.
2. Replace the contents of `App.js` with `starter/App.js`.

No other setup. Do not add libraries. Mouse only is fine.

## Ground rules

- The service (`saveSegment`) behaves exactly as its types and comments say. Do not edit it.
- Saves are slow and can fail. The screen should still feel instant.
- One reviewer at a time.
- The checkbox "Debug: every save fails" lets you see failures.
- Think out loud, as you would with an interviewer. Run the code after every small change.

## Parts

Work in order. Keep what you have working before you start the next part.

**Part 1: review with optimistic saves.** Add Approve and Reject to each row. Update the screen at once, then save. If the save fails, undo what the reviewer saw and tell them why. Let them try again.

**Part 2: a summary computed from the data.** At the top show how many segments are reviewed out of the total ("reviewed" means not pending). Add filters for all, pending, approved and rejected. Flag any translation that is too long to dub: more than 18 characters per second of the segment's length.

**Part 3: edit a translation.** Let the reviewer click a translation, edit it, and save. Read what the service says about editing an approved segment. Then consider: the reviewer saves a long edit, then immediately saves a short one, and the replies arrive in the wrong order. What should the screen show? What if the text is empty?

**Part 4: discuss.** The reviewer closes the tab while saves are still in flight, or one has failed. What should happen?

## If you finish early

Add a "next to review" button that jumps to the first pending segment after the current one, wrapping round. What if nothing is pending, or only the current one is?

## Check yourself

See the evaluation criteria in the document you were sent with this link. Practise it twice: once for working code, once narrating aloud.
