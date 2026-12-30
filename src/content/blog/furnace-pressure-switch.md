---
title: "Furnace Pressure Switch Tripping? The Switch Is Rarely Broken"
description: "A furnace pressure switch error usually means a blocked vent, a wet hose or a clogged trap, not a bad $40 switch. Find the real cause and what each fix costs."
author: daniel-ware
category: heating-cooling
tags:
  - furnace
  - hvac-repair
  - troubleshooting
  - safety
  - repair-cost
date: 2026-12-30
faq:
  - q: "Can a dirty furnace filter cause a pressure switch error?"
    a: "Not directly. The pressure switch watches the inducer and venting side of the furnace, not the blower side, so a clogged filter shows up as overheating and high-limit trips instead: the burners shut off mid-cycle while the blower keeps running. A packed 1-inch filter is the usual culprit there. If your board is flashing a pressure switch code, look at the vent pipes, hose and condensate trap first."
  - q: "Why does my pressure switch error only happen when it's windy or snowing?"
    a: "Wind gusting across a sidewall vent termination can cut the draft the inducer creates, and snow or frost can partially block the intake and exhaust pipes. Install manuals call for the pipes to sit at least 12 inches above grade or the expected snow line, so keep drifts shoveled below them and knock off ice after storms. If wind trips it regularly, a tech can add a termination kit or relocate the vent."
  - q: "Should I blow into the pressure switch to clear it?"
    a: "No. The switch diaphragm is calibrated to a fraction of an inch of water column (a rating like -0.90 in. w.c. is printed on it), and lung pressure can stretch it. Pull the hose off and blow through the hose alone, away from the switch, then check the port on the inducer housing for blockage with a small wire."
  - q: "How long does a furnace pressure switch last?"
    a: "There's no fixed lifespan, and many last as long as the furnace. Failures come from a torn diaphragm, corroded contacts from condensate, or a cracked plastic housing, so a switch on a 15-year-old condensing furnace is more likely to be the culprit than one on a 3-year-old unit."
  - q: "Is it safe to run the furnace with the pressure switch jumped for one night?"
    a: "No. A jumper lets the burners light without proof that exhaust is leaving the house, which is how carbon monoxide ends up in living spaces. Run a UL-listed space heater or two, each plugged straight into its own wall outlet (no extension cords), for the night and get the cause fixed."
draft: false
hero_image: /images/posts/furnace-pressure-switch.webp
hero_alt: "Goodman gas furnace beside a water heater in a painted unfinished basement with ductwork overhead"
hero_credit:
  name: "Josh (PleaseLinkToOurWebsite)"
  url: "https://www.pexels.com/photo/spacious-unfinished-basement-in-ohio-home-40440114/"
---

A pressure switch error almost never means you need a new pressure switch. The switch is a messenger. It's telling you the furnace can't prove its exhaust is leaving the house, and replacing the messenger while the vent is still blocked just gets you the same error with a fresh $60 part bolted to the cabinet.

So treat the code as a starting point. Below: what the switch actually checks, a table of the real causes with what each costs to fix, and the one shortcut you should never take.

## What the pressure switch proves

Nearly every modern gas furnace with an induced-draft fan runs the same basic startup sequence. The pressure switch sits at step three, and nothing after it happens until it says yes.

1. The thermostat calls for heat.
2. The control board starts the **inducer motor**, a small fan that pulls combustion gases through the heat exchanger and pushes them out the flue or PVC vent.
3. The inducer creates a slight vacuum. A rubber hose carries that vacuum to the **pressure switch**, and a diaphragm inside snaps the contacts closed once the draft hits the switch's set point.
4. With the switch closed, the board energizes the igniter (a hot surface igniter on most current furnaces).
5. The gas valve opens, the burners light, and the flame sensor confirms flame.
6. After a delay, the blower starts pushing warm air into the ducts.

Look at the switch body and you'll see its set point printed on it, something like "-0.65 in. w.c." or "-1.10 in. w.c." That's inches of water column, and the number is negative because the switch reads suction. It's a tiny amount of pressure. A partially blocked pipe, a few tablespoons of water in a hose, or a tired inducer can keep the draft just short of that number.

If the problem is further down the list (burners light, then shut off after a few seconds), you're past the pressure switch. That pattern points to [a dirty flame sensor](/blog/how-to-clean-furnace-flame-sensor/) instead.

## Reading the error code: open vs. closed

Furnace boards report pressure switch trouble in a few distinct ways, and two of them mean opposite things.

| What the board reports | What it means | Where to look first |
|---|---|---|
| Pressure switch **did not close** (often listed as "stuck open") | The inducer ran but the switch never sensed enough draft | Vent pipes, hose, condensate trap, inducer motor |
| Pressure switch **stuck closed** | The switch was already closed before the inducer started | A failed switch, or a stuck relay on the control board |
| Pressure switch **opened during the cycle** | Draft was proven, then lost while running | Wind at the termination, water sloshing in the vent or trap, a weak inducer |

The blink codes differ by brand and board. On many Goodman boards, three flashes means the switch didn't close and two flashes means it's closed when it shouldn't be, but don't rely on that from memory. The code chart is printed on the inside of the blower door, and that chart wins.

"Stuck closed" is the one fault where the switch itself is the usual suspect. "Did not close" is the one you'll see most, and it's almost always about airflow on the exhaust side.

## The real causes and what each one costs

| Cause | How to spot it | Fix | Can you do it? | Rough cost |
|---|---|---|---|---|
| Blocked intake or exhaust termination | Snow drift, ice cap, bird or wasp nest, leaves in the PVC outside | Clear the pipe ends | Yes, from outside | $0 |
| Water in the pressure switch hose | Hose sags in a loop; you can see droplets inside | Drain it, reroute so it slopes back to the port | Yes, power off | $0 to $10 |
| Cracked, split or loose hose | Hose is brittle, split at the end, or pops off | Replace with matching silicone tubing | Yes | $5 to $15 |
| Clogged condensate trap or drain (condensing furnaces) | Water backing up in the collector box, gurgling, error after long runs | Clean the trap and drain line, flush with water | Often yes | $0 to $25 DIY, $125 to $250 service call |
| Plugged port on the inducer housing | Hose is clear but the nipple it connects to is crusted shut | Clear with a small wire or drill bit by hand | With care | $0 DIY, part of a service call |
| Weak or failing inducer motor | Rattle, hum, slow spin-up, hot smell; switch closes then drops out | Replace the inducer assembly | Pro job | $400 to $1,100 installed |
| Failed pressure switch | Draft measures correctly but the switch won't close (or won't open) | Replace with exact OEM-rated switch | Pro recommended | $150 to $400 installed |
| Vent design problem | Too many elbows, too-long run, sags that hold water, wrong pipe size | Re-pipe venting to the install manual | Pro job | $300 to $1,500+ |
| Loose wire or bad board relay | Switch tests fine; intermittent code | Repair wiring or replace board | Pro job | $150 to $600 |

The costs above are national ballparks for 2026. Prices vary by region and by brand, and OEM parts for Carrier, Lennox and Trane cost more than aftermarket equivalents.

### Blocked terminations

High-efficiency furnaces pull combustion air and push exhaust through two PVC pipes, usually out a side wall. Those pipe ends sit low enough that a single snowstorm can bury them, and the exhaust's water vapor can freeze into a ring of ice around the opening on a very cold night. Birds and wasps love the intake pipe in spring and fall.

Walk outside and look before you do anything else. Clear snow by hand, knock ice off with your palm (not a hammer; PVC gets brittle in the cold), and pull out any nest material you can reach. If the furnace runs again within a few minutes of a reset, you found it.

### The hose and the condensate trap

These two account for a lot of mid-winter calls on condensing furnaces. The exhaust on a 90%-plus furnace is wet. Water can creep into the pressure switch hose, and if the hose sags in a U, that water pools in the low spot and blocks the signal. Pull the hose off the switch (power off first), drain it, and reroute it so it runs downhill back to its port.

The condensate trap is a plastic fitting (often a clear or white loop) that lets water drain out of the furnace while keeping exhaust in. When it clogs with sludge or algae, water backs into the collector box, the inducer can't pull a proper draft, and the switch never closes. Many traps can be removed, rinsed in a bucket and reinstalled. Check your installation manual first, because some traps need to be primed with water when you put them back.

### The inducer motor

If the hose is dry, the vents are clear and the code keeps coming back, listen to the inducer at startup. A healthy one spins up within a second or two and runs smooth. A failing one hums, rattles, squeals, or ramps up so slowly that the board times out before the switch closes. Some will run fine cold and drop out once they warm up, which shows up as the switch opening mid-cycle. And that intermittent pattern can look a lot like [a furnace that short-cycles](/blog/furnace-short-cycling/) for other reasons.

An inducer replacement isn't a part you should order online and swap yourself. It's bolted to the flue collector with a gasket that has to seal against exhaust gas, and a bad seal leaks carbon monoxide into the cabinet.

## How a pro tests it (and what you can safely check)

A good technician doesn't guess. They tee a **digital manometer** into the pressure switch hose, start the furnace, and read the actual draft. If the reading is weaker than the number printed on the switch, the problem is upstream (venting, trap, inducer). If the reading is stronger than the set point and the switch still won't close, the switch is bad. That single reading separates a $0 fix from a $400 one, and it's the question to ask anyone who quotes you a new switch: "What did the manometer read?"

You can safely do the visual work yourself:

1. Turn off power to the furnace at the service switch.
2. Check both PVC terminations outside.
3. Pull the hose off the pressure switch. Look for water, cracks or a hard, brittle end.
4. Blow gently through the hose only, never into the switch itself.
5. Check that the port on the inducer housing is open.
6. Look at the condensate trap and drain line for standing water or sludge.
7. Reassemble, restore power and watch one full startup.

A multimeter continuity test across the switch terminals while the inducer runs will tell you whether it's closing, but that means working inside a live cabinet with 120 volts nearby. If you're not comfortable with that, stop at step 7 and call.

If you ever smell gas while you're working on the furnace, stop. Don't flip switches or use your phone inside. Leave the house and call your gas utility or 911 from outside.

## Never jumper the pressure switch

Plenty of forum threads suggest bridging the two switch terminals with a wire to "test" it or get heat for the night. Don't. The pressure switch is the only thing that proves combustion gases have somewhere to go before the burners light. With a jumper in place, the furnace will happily fire into a blocked or disconnected vent, and the exhaust, carbon monoxide included, spills into the cabinet, the basement and then the house. On a condensing furnace it can also flood the heat exchanger with condensate.

The EPA lists [blocked, disconnected or leaking furnace flues among the indoor sources of carbon monoxide](https://www.epa.gov/indoor-air-quality-iaq/carbon-monoxides-impact-indoor-air-quality). That's exactly the failure the pressure switch exists to stop. And if you don't already have a CO alarm on every level of the house, add them now; [NFPA's carbon monoxide guidance](https://www.nfpa.org/education-and-research/home-fire-safety/carbon-monoxide) covers placement, and the same logic as [wiring and placing smoke alarms](/blog/how-to-install-smoke-detectors-the-right-way/) applies.

## Replacing the switch: get the exact rating

When the switch really is bad, the replacement has to match the original's part number or its exact set point and contact type. A switch rated -0.50 in. w.c. on a furnace designed for -0.90 will close with too little draft, which defeats the point. Universal "adjustable" switches exist, but they put calibration in your hands, and that's not where it belongs.

| Item | Part only | Installed by a pro |
|---|---|---|
| Pressure switch (aftermarket, same set point) | $20 to $60 | $150 to $300 |
| Pressure switch (OEM, Carrier/Lennox/Trane) | $50 to $150 | $200 to $400 |
| Hose replacement | $5 to $15 | Usually folded into the service call |
| Condensate trap cleaning | $0 | $125 to $250 |
| Inducer motor assembly | $150 to $500 | $400 to $1,100 |
| Diagnostic visit | n/a | $75 to $150 (often credited toward the repair) |

Condensing furnaces often have two pressure switches, one on the inducer and one on the collector box, and some two-stage furnaces have a separate switch for high fire. Make sure the one being replaced is the one that actually failed.

## When the error keeps coming back

A single trip after a blizzard is a nuisance. A pressure switch code every week is a symptom of something structural. Use this rule:

- **Cleared vents and drained hose fixed it?** You're done. Add a termination check to your [fall furnace maintenance routine](/blog/furnace-maintenance-checklist/) so it doesn't sneak up next winter.
- **Keeps tripping on windy days?** Ask about a concentric vent kit or moving the terminations to a sheltered wall.
- **Trips after long runs on cold nights?** Suspect the condensate trap, a sag in the exhaust pipe that collects water, or condensate freezing in a line that runs through an unheated space.
- **Inducer is noisy and the furnace is past 15 years old?** Get the inducer quote, then compare it against [what a full furnace replacement costs](/blog/furnace-replacement-cost/) before you spend $900 on a unit that may need a heat exchanger next.

Condensing furnaces have more of these failure points (the trap, the wet exhaust, two PVC pipes outside) than 80% models do. That's a real trade-off to weigh, and it's covered in [the case for a high-efficiency furnace](/blog/high-efficiency-furnace-worth-it/). For other no-heat causes that aren't pressure related, the [furnace not turning on](/blog/furnace-not-turning-on/) checklist walks through the thermostat, power and gas side.
