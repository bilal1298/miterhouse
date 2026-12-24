---
title: "LiftMaster Opener Repair Starts With the Blink Code"
description: "LiftMaster arrow codes, learn-button LED flashes and battery lights decoded, plus which part each fault points to and when a repair stops being worth it."
author: daniel-ware
category: windows-doors
tags:
  - garage-door-opener
  - troubleshooting
  - repair-cost
  - garage-door
  - diy
date: 2026-12-24
faq:
  - q: "Why is my LiftMaster flashing 10 times?"
    a: "On many older LiftMaster and Chamberlain openers, the work lights flash 10 times when the safety sensors are blocked, misaligned or miswired. Openers and replacement logic boards made after 2022 don't use that signal, so on a newer unit check the sensor LEDs directly: amber on the sending side, green on the receiving side."
  - q: "How do I reset my LiftMaster garage door opener?"
    a: "For a fault code, unplug the opener for 5 seconds (disconnect the battery backup first on battery models) and plug it back in. That clears a temporary fault; it doesn't erase remotes. Holding the learn button about 6 seconds is a different thing entirely: it wipes every remote and keypad from memory."
  - q: "What does a 4-1 code mean on a LiftMaster?"
    a: "4-1 means the opener felt resistance while closing and reversed. Look for something in the door's path, a dry or broken roller, a bent track, or a down limit set past the floor; Chamberlain Group's guidance says to fix the binding, not turn up the force."
  - q: "Is it worth replacing the logic board on a LiftMaster?"
    a: "On an opener under about 10 years old with a board still in production, yes: a board runs roughly $100 to $300 installed against $400 to $800 for a new belt-drive opener. On an older AC chain drive with no battery backup or Wi-Fi, put that money toward a new unit instead."
  - q: "Why does my LiftMaster beep?"
    a: "Beeping with an orange battery light means the opener is running on its battery backup during a power outage; a solid red light with a beep every 30 seconds means the battery can no longer hold a charge and needs replacing."
draft: true
hero_image: /images/posts/liftmaster-opener-troubleshooting.webp
hero_alt: "Technician soldering a joint on a green circuit board, the type of logic board that fails in older openers"
hero_credit:
  name: "Maikol Herrera"
  url: "https://www.pexels.com/photo/close-up-of-circuit-board-soldering-process-38145576/"
---

Your LiftMaster is already telling you what's wrong. Its lights and arrows blink in patterns that point at a specific system: the safety sensors, the wall control, the motor, the logic board or the door itself. The catch is that LiftMaster (and its sister brand Chamberlain) has used at least three different ways of showing those codes over the years, and the same number of blinks doesn't always mean the same thing on different models.

So step one isn't counting blinks. It's figuring out which code system your opener uses.

## Step one: find the model number and the code system

The model number is on a label on the side or back of the motor unit, sometimes under the light lens. Write it down. You'll need it for the manual, for parts, and to confirm any code on Chamberlain Group's support site, which covers both LiftMaster and Chamberlain.

Then look at the opener and match it to one of these:

| What blinks | Which openers | How to read it |
|---|---|---|
| UP and DOWN arrow buttons on the motor unit | Security+ 2.0 myQ models, plus wall-mount 8500W, LJ8900W and LJ8950W | Count UP flashes, then DOWN flashes: 1 UP then 5 DOWN is code 1-5 |
| LED next to the learn button | Older AC-powered openers and models such as the 3800, 3900, 8500 and 2500 series | Count flashes between pauses: "4 flashes, pause, 4 flashes" is code 4 |
| The opener's work lights | Many pre-2022 units | 10 flashes means a safety sensor problem |
| Battery LED by the learn button | Battery backup models | Color: green, orange or red |
| Lights inside the adjustment button | Built-in Wi-Fi models | Color and blink pattern show Wi-Fi status |

The learn button's color also tells you the radio system: yellow on Security+ 2.0 openers and white on the newest Security+ 3.0 models. That matters when you buy remotes, and it matters below, because some tests don't work on Security+ 2.0 units.

## Arrow codes (Security+ 2.0 and newer)

These come from Chamberlain Group's [diagnostic code page](https://support.chamberlaingroup.com/s/article/Garage-Door-Opener-Diagnostic-Codes), with commentary on what each one means in practice.

| Code | What the opener is reporting | What to do |
|---|---|---|
| 1-1 | Safety sensors blocked, misaligned, disconnected or not communicating | Clear the beam, clean the lenses, realign until both sensor LEDs are steady |
| 1-2 | Sensor wires reversed or shorted | Match white to white and striped to striped at both ends; look for a staple through the wire |
| 1-5 | No RPM detected: opener hums or clicks, door barely moves | Check door balance, slide lock, trolley connection; on a jackshaft, reconnect the release |
| 1-6 | Door moved without a command or drifted down | Balance test; on a jackshaft, reconnect the release if the door was moved by hand |
| 2-1 to 2-5 | Logic board component failure | Power cycle; if it returns, the board needs replacing |
| 3-5 | Cable tension monitor detected slack (jackshaft only) | Check the monitor's connection; if a cable looks loose or off its drum, stop and call a pro |
| 4-1 | Resistance while closing | Clear the path, check rollers and track, check the down limit |
| 4-2 | Resistance while opening; door stops early | Check balance and track; don't adjust springs |
| 4-3 | RPM lost while closing; door reverses near the floor | Clear and inspect; if it persists, travel module or RPM sensing |
| 4-4 | RPM lost while opening | Balance test; a broken spring often shows up here |
| 4-5 | Unrecognized travel module | Usually after a part swap; install the correct module for your model |
| 5-5 | Remote light required (jackshaft only) | App, schedule and timer-to-close won't run without a paired remote light |

### What the codes don't say out loud

**The 1-series is almost always outside the motor.** Codes 1-1 and 1-2 are the sensors and their wiring, and they're free or cheap to fix. Chamberlain's page recommends a short-wire test (connecting the sensors to the opener with a short new run of wire) to tell a bad sensor from a damaged wire. The full alignment and sunlight routine is in [the garage door won't close checklist](/blog/garage-door-wont-close/).

**The 4-series is usually the door, not the opener.** Resistance and RPM-loss codes mean the opener felt the door fight back. Dry rollers, a bent track section, a door that's partly off its track, or a weak spring all trigger them. Turning up the force to make the code go away is the wrong move. It hides the problem and defeats the safety reversal that federal rules require.

**The 2-series is the board.** Power-cycle first: disconnect the battery backup if there is one, unplug the opener for 5 seconds, plug it back in, reconnect the battery. If the code returns, you're pricing a logic board.

## Learn-button LED codes (older and AC-powered models)

These come from Chamberlain Group's [flashing LED article](https://support.chamberlaingroup.com/s/article/What-does-the-flashing-LED-next-to-the-learn-button-mean-1484145519298).

| Flashes | Meaning | Fix |
|---|---|---|
| 1 | Safety sensor wire broken or disconnected | Check the wire at both ends; repair or reattach |
| 2 | Sensor wire shorted, or black and white wires reversed | Correct the polarity; find and fix the short |
| 3 | Door control (wall button) or its wire is faulty | Test the control and its wire (see below) |
| 4 | Sensors slightly misaligned: sending LED steady, receiving LED dim or flickering | Clean the lens, realign the receiving sensor, check the track is secure |
| 5 | No RPM detected in the first second: mechanical stoppage or motor issue | Depends on what the motor does (see below) |
| 6 | Motor circuit failure | Replace the logic board; the motor itself rarely fails |

Two caveats that trip people up:

- **Model differences are real.** The manual for the 3800 jackshaft opener reverses codes 3 and 4 (3 is misalignment, 4 is the door control) and adds a 9-flash code for the cable tension monitor. Always confirm against your model's manual.
- **Newer boards dropped the sensor codes.** Chamberlain notes that openers and replacement logic boards made after 2022 no longer show the 1-, 2- and 4-flash sensor codes. On a new board, check the sensor LEDs directly.

### Reading a 5-flash code by sound

Code 5 covers a lot of ground, so listen to what the motor does:

- **Runs normally afterward:** a glitch. Unplug for 5 seconds and reconnect.
- **Hums for under 5 seconds, then stops:** the door is fighting it. Check balance, the manual slide lock, and whether the trolley is jammed against the stop bolt. On AC units, a weak capacitor causes this too. An overheated motor needs up to 45 minutes to cool.
- **Hums 5 to 30 seconds, then stops:** look for a disconnected trolley, a broken sprocket or stripped gears.
- **Door moves only 6 to 8 inches:** an RPM sensor problem: its wiring harness, the interrupter cup, or the sensor itself.
- **Single click, no movement:** reconnect the DC motor harness, let an AC motor cool, or the logic board or transformer has failed.

### The wall-control test (3-flash code)

On older openers with a simple push-button control, disconnect the control's wires and touch them together. If the opener runs, replace the wall control. If not, jumper the red and white terminals on the motor unit; if that runs it, the wire between them is bad. This test doesn't work on Security+ 2.0 openers, which use a powered multifunction control.

## Lights that aren't fault codes

Not every blink is a failure.

- **Battery LED green:** normal power.
- **Battery LED solid orange, beeping about every 2 seconds:** power is out and the door is running on battery.
- **Battery LED flashing orange, beeping every 30 seconds:** battery is low during an outage.
- **Battery LED solid red, beeping every 30 seconds:** the battery can't charge anymore. Replace it.
- **Wi-Fi lights:** solid green is connected. Blinking blue is ready for setup in the myQ app. Blinking green means it's still trying to reach the myQ server.
- **Work lights flash 5 times with a beep:** the door hit an obstruction (it stops when opening, reverses when closing) or a travel programming session timed out.
- **Wall control LED blinking when you press a remote:** lock mode is on. Hold the lock button about 2 seconds to clear it.

The colors and beep intervals are from Chamberlain's [status LED article](https://support.chamberlaingroup.com/s/article/What-do-the-different-color-LEDs-on-a-garage-door-opener-mean-1484145705319).

## Resetting travel limits on arrow-button models

If the door stops short of the floor, reverses right at the floor (a 4-1 code is common), or doesn't open fully, reprogram the travel. On Security+ 2.0 myQ models (not "MC" models, which use a different method):

1. Make sure the door is connected to the trolley.
2. Press and hold the adjustment button until the UP arrow flashes or you hear a beep.
3. Hold the UP or DOWN arrow until the door reaches the open position you want. Press and release the adjustment button. The lights flash twice and the DOWN arrow starts flashing.
4. Hold an arrow until the door reaches the closed position you want. Press and release the adjustment button. The lights flash twice and the UP arrow flashes.
5. Press and release UP. The door opens to the set position.
6. Press and release DOWN. The door closes, and the opener learns the force it needs.
7. Run the reversal test: lay a 2x4 flat under the center of the door and close it. It must reverse on contact.

If the lights flash 5 times during these steps, programming timed out; start over. Make sure the open door clears your car's roof rack before you call it done.

## The learn button: two seconds vs six

Press the learn button briefly and the opener is ready to pair a remote, keypad or car button. The steps are in [how to program a garage door remote](/blog/how-to-program-garage-door-remote/).

Hold it for about 6 seconds, until the LED goes out, and you erase every remote and keypad stored in memory. On some models, holding it again right away also erases myQ accessories. People do this by accident while trying to pair a remote, then think the opener died. If every remote quit at once after someone was up on a ladder, that's probably what happened.

## Parts that fail and what they cost

| Part | Symptom or code | 2026 cost | DIY? |
|---|---|---|---|
| Safety sensors (pair) | 1-1, 1-2; LED codes 1, 2, 4 | About $70–$200 with a pro visit | Yes, low-voltage wiring |
| Wall control | LED code 3 | Inexpensive part | Yes |
| Gear and sprocket kit | Motor runs, trolley doesn't move; white plastic shavings | About $30–$50 in parts | Yes, if handy |
| Logic board | 2-series codes; LED code 6; dead after a storm | Roughly $100–$300 installed | Often, with care |
| Travel module | 4-3, 4-5; door won't stop at limits | Moderate part; model-specific | Often |
| RPM sensor (older units) | Door moves 6–8 inches and stops | Inexpensive part | Yes |
| Capacitor (AC units) | Hum, no movement | Cheap part | Pro, unless you can safely discharge one |
| Belt or chain | Trolley won't move, slack drive | Varies by rail length | Yes |

If a logic board died in a thunderstorm, a new board alone won't stop it happening again. [Whole-house surge protection](/blog/whole-house-surge-protector/) covers every circuit, including the ceiling outlet the opener plugs into.

## When LiftMaster repair stops making sense

Repair is the right call for a sensor, a wall control, a gear kit, or a board on an opener that's still in production. Replace the whole unit instead when:

- **It's pre-1993.** It predates the federal entrapment rules and the photo-eye requirement. Don't invest in it.
- **The board is discontinued.** Search your model number on the manufacturer's parts pages. No board, no future.
- **The quote passes half the price of a new opener.** A belt drive runs roughly $400 to $800 installed. [What opener installation costs](/blog/garage-door-opener-installation-cost/) has the full breakdown.
- **The 4-series codes keep coming back.** That's a door problem, and a new opener won't solve it. Get the door balanced and the rollers and track checked first. [What garage door repairs cost](/blog/garage-door-repair-cost/) gives you fair prices for that work.
- **You want features it can't add.** Battery backup (required in California), Wi-Fi, a DC belt drive.

If you're shopping, the LiftMaster-versus-Chamberlain choice comes down to dealer install versus retail DIY, not build quality. [How Chamberlain, LiftMaster and Genie compare](/blog/chamberlain-vs-liftmaster-vs-genie/) lays out the trade-offs. And if your opener isn't showing any code at all, start with [the opener-not-working symptom checklist](/blog/garage-door-opener-not-working/) instead.
