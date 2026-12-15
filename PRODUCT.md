# Product Design · Promotion Countdown

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite

## Project language

Write documentation, code identifiers, comments, and configuration keys in English so AI agents can work from a consistent project vocabulary. Choose the language visitors see through the copy file.

## Purpose and audience

A single web page to share with a friend who is about to be promoted and their close circle. It counts down to the moment the promotion officially takes effect, then reveals the new job title and a personal congratulations message.

## Visitor experience

| When                                      | What appears                                                                                                                                   |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Before the target time                    | The friend's name, an opening line, and the remaining days, hours, minutes, and seconds. The target date and time zone appear below the timer. |
| At the target time                        | The timer automatically gives way to the congratulations message and new job title.                                                            |
| When the link opens after the target time | The congratulations message and new job title appear immediately.                                                                              |

On phones, the opening line and timer are the focus before the reveal. Afterward, the friend's name and new title take center stage. Time labels stay readable on narrow screens. Screen readers can access the target time and receive one announcement when the message appears.

## Visual direction

The page should feel like a surprise party thrown by close friends. The countdown looks like a flip clock made from colorful cards. When time runs out, it gives way to a large greeting card.

- **Color.** Use a warm cream background and dark purple text. Give the day, hour, minute, and second panels distinct colors such as lemon yellow, coral, sky blue, and mint green.
- **Shape and type.** Set large, heavy, rounded digits inside cards with dark outlines. Hand-drawn stars and small paper cutouts frame the edges.
- **Voice.** Keep the wording short and familiar, like a message in a group chat. The friend's name and new title are the most prominent elements on the greeting card.

### Mascot

The mascot is an Indonesian male office worker in full-body pixel art. He has short black hair, warm medium-brown skin, and dark eyes with no glasses. He wears a mint collared shirt and a matte black ID card frame and greets visitors with a wave. Place him beside the countdown on wide screens and scale him down on phones so the timer stays prominent.

- [During the countdown](assets/office-worker-mascot.png), the lanyard is bright yellow-green.
- [At and after the reveal](assets/office-worker-mascot-reveal.png), both sides of the lanyard transition from blue at the shoulders through purple to red at the clip. Use the same pose and framing for the swap, including when someone first opens the link after the target time.

## Animation sequence

| When                              | Motion                                                                                                                                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The link opens                    | The timer is readable immediately. Over about half a second, shadows appear behind the cards in order from days to seconds, like a deck being dealt.                                                      |
| Each second                       | Changing digits fold along the center line like a mechanical flip clock. A shadow briefly marks the fold, and the next digit settles within about 200 ms. The card frames and labels stay in place.       |
| A minute, hour, or day rolls over | The changing digits flip together. A color accent travels from the seconds panel to the largest unit that changed. For example, when `01:00` becomes `00:59`, the accent travels from seconds to minutes. |
| The final 10 seconds              | The seconds display grows in the center. A multicolored ribbon unfurls from below as the countdown approaches zero.                                                                                       |
| The timer reaches zero            | The ribbon sweeps upward to reveal the greeting card and new job title. Confetti bursts from the edges. The message is readable within about 800 ms, and the confetti clears within two seconds.          |
| After the reveal                  | The greeting card stays centered among hand-drawn stars. Visitors who open the link or return to the tab after the target time see the card immediately.                                                  |

Visitors who arrive during the last 10 seconds see the large seconds display immediately. The timer shows the current remaining time when the tab becomes active again. The reveal plays once for visitors watching when the target time arrives. With reduced motion enabled, digits update in place, color accents change gently, and the greeting card appears with a short fade.

## Draft copy

**Before the target time**

Big news is coming for {name}.

**When the countdown ends**

Congratulations, {name}!  
It's official. You're now {jobTitle}. So proud of you!

## Editable copy

Store the nickname, job title, heading, opening line, congratulations message, and time unit labels in `public/copy.json`. Use the `{name}` and `{jobTitle}` placeholders so each value can be edited in one place.

Set the `name` and `jobTitle` values once in the copy file. React reads the file when the page opens and fills those values wherever the templates use them. Edit and publish the copy file to update the wording.

## Countdown configuration

Store the official start time in `public/countdown.json`. The `targetAt` setting is an ISO 8601 timestamp with an explicit offset. The `timeZone` setting controls the displayed date and time and defaults to `Asia/Jakarta` (WIB, UTC+07:00). Edit and publish this file to change the target or display time zone.

## Behavior and constraints

- The first version covers one friend, one target time, and one congratulations message. The page is static and runs entirely in the browser.
- The timer calculates the remaining time from the device clock and recalculates when the tab becomes active again, including after the phone is unlocked.
- The job title stays off-screen until the reveal. Visitors who inspect the public copy file may see it earlier, which is acceptable for this countdown.

## Acceptance criteria

- Opening the link before the target time shows the remaining time and target date. The job title first appears in the greeting.
- The greeting appears automatically when an open countdown reaches the target time. Refreshing or reopening the link afterward goes straight to the same greeting.
- On phones, digits remain readable and their frames stay in place as units change. Confetti stays clear of the text. Reduced motion preserves both the time updates and the greeting.
- Visitors in different time zones count down to the same moment when their device clocks are accurate.
- After an edit to `copy.json` is published, reopening the link shows the updated wording without changes to the React source.
- The same link works on phones and desktops without a login.

