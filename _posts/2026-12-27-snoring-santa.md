---
title: Fixing the snoring Santa
section: tinkering
tags: [christmas, electronics, repair]
description: "A repair log: a battery-powered Santa that's been in my family for more than 20 years stopped breathing and only snores some of the time, so I performed open heart surgery Tony Stark style on him"
image: /assets/img/posts/snoring-santa/santa-asleep.jpg
image_alt: The Santa back together and asleep in his little wooden bed, under a plaid blanket with green satin trim
---

We have a multitude of boxes containing Christmas gadgets and gizmos aplenty, whosits and whatsits galore and these are just the ones that survived the global move from Taiwan to Utah. This particular toy though, means more than the others. I wouldn't say it's an heirloom, but I don't remember a Christmas without it. It's easily over 20 years old. I don't recall when, but some time in the last 5 years it stopped working the way it used to. It used to play a sound of Santa snoring and his chest would heave up and down. That always reminded me of my dad, with his sonorous snores loud enough to be a tactical liability (but hey, I don't have much of a leg to stand on in that aspect either. Thank doc for CPAP machines.)

## The easy stuff first

I could at least get this far without Claude's help. First, check the batteries, then check the contacts. The batteries read as new on the multimeter and there was no corrosion on the contacts in the battery box. There was a little bit of rust, but seemed unlikely to cause issues. It takes C batteries (ew). Time to enlist some help. 

![The other end of the battery box: the metal plate bridging the two cells, with brown rust spots around its rivet](/assets/img/posts/snoring-santa/battery-contacts-bridge.jpg)

## Getting Santa disrobed... I mean disassembled

We had to violate St. Nick a bit in order to gain access to his internals. Turns out Santa has his ass bolted to the bed (I feel the same way on cold mornings). 

![The Santa with his blanket and chest padding pulled back, showing a silver hobby motor with red and black wires attached to a cream plastic gearbox under his chest, a brown box under his head, and the battery box beside it](/assets/img/posts/snoring-santa/before-disassembled.jpg)

Now that we have clearance, we can take apart the small box that contains the circuit board (bottom right in the picture where the on/off switch is) and remove the motor from Santa's hollow shell. 
I measured the voltage across the two wires coming out of the battery box with the switch on: 3.2V. No problem there. The red wire coming out of the battery box goes into the switch, so this path doesn't test that yet. 

{% include claude.html text="A steady 3.2V means no current is flowing at all. Somewhere after the battery box the circuit is broken. It isn't a jam: a jammed motor would still pull current and drag the voltage down a little." %}

With the switch out of its container, I had to figure out which direction was on and which was off. A simple test with a probe at each prong and the multimeter in continuity mode made this simple enough. It beeps when the switch is on (completed circuit) and stays quiet when it's off.

{% include figure.html src="/assets/img/posts/snoring-santa/switch-on-position.jpg" alt="The slide switch out of its housing: three lugs, red wires soldered to the middle and bottom ones, the top lug unused, lever pushed toward the bottom" caption="This is on btw" %}

## Found the culprit - the motor

{% include figure.html src="/assets/img/posts/snoring-santa/motor-gearbox.jpg" alt="The motor attached to its cream plastic gearbox, with the gears showing" caption="The motor and gearbox, out of Santa for the first time in 20 years." %}

Measuring the resistance across the two leads of the motor showed that they weren't connected at all. Claude suggested that there could be dead patches in the motor connection and to turn the motor manually and retest the resistance. One 60-degree turn later and we have resistance! (the electrical kind, not the mechanical kind)

{% include claude.html text="The motor went from no reading to some reading just because the shaft moved, so it isn't completely dead. The likely problem is dirty or worn contacts inside it, which would also explain why he only starts sometimes." %}

With the heart (batteries) of Santa reinstalled... HE'S ALIVE!! I left him with his heart pumping for a few minutes to help wipe the contacts clean. 

<video controls playsinline preload="none" poster="/assets/img/posts/snoring-santa/santa-working-disassembled-poster.jpg" aria-label="The motor and gearbox on the desk, wired to the circuit board, speaker and battery box in the bed" style="width: 100%; height: auto; border-radius: 12px;"><source src="/assets/img/posts/snoring-santa/santa-working-disassembled.mp4" type="video/mp4"></video>

I did 10 on/off cycles and it worked 9.5 out of 10 times. On the third try, the motor moved a hair, then stopped. [Switching it off and back on](https://www.youtube.com/watch?v=5UT8RkSmN4k) made it work again. 


## Conclusion

<video controls playsinline preload="none" poster="/assets/img/posts/snoring-santa/santa-resurrected-poster.jpg" aria-label="Santa back together in his bed under a plaid blanket, switched on" style="width: 100%; height: auto; border-radius: 12px;"><source src="/assets/img/posts/snoring-santa/santa-resurrected.mp4" type="video/mp4"></video>

Santa is revived, but probably needs some more work. I did another 10 on/off cycles after putting him back together, and he stalled once again. There's still some connection issues with the motor that either needs a clean or a replacement. The snoring audio doesn't sound great, but it probably never did. Given that it's past Christmas at this point, I've decided to reassemble Santa as-is, without gluing down his comforter so I can take it apart easier next time.

**P.S.** Dammit. After rewatching the last video, I realized that his snore isn't synced up with his belly. Project for another day.