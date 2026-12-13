---
title: "Failure to Light, or How the Electrical Gremlins Stole Christmas"
section: tinkering
tags: [repair, christmas, electronics]
description: "A walkthrough of how I troubleshot $10 Christmas lights by spending over $40 and 3 hours"
image: /assets/img/posts/mini-xmas-tree-lights/hero.jpg
image_alt: The small pre-lit tree lit up in multicolor on a corner shelf last Christmas, next to a TV playing a fireplace video above a garland-wrapped mantel
---

![The small pre-lit tree lit up in multicolor on a corner shelf last Christmas, next to a TV playing a fireplace video above a garland-wrapped mantel](/assets/img/posts/mini-xmas-tree-lights/hero.jpg)

The manufacture date on the small Christmas tree in the corner says 2014 and who knows why my family bought a mini tree. Regardless, I've been using it as my sole Christmas tree from college until I bought a house, at which point it got relegated to the basement living room. Unfortunately, it went dark on December 6th. Instead of being fiscally practical, I decided I would attempt to fix it, spending over $40 and 3 hours of my time in the process. Why? I like to know how things work and I hate the idea of throwing away something that's 90% working (spoiler: it was way less than 90% functional). Disclaimer: I forgot the vast majority of electrical systems information that I learned in my computer engineering degree and relied heavily on Claude to help me troubleshoot this. 

## How the system works

- Plugs straight into 120V outlet
- Cord tag: 20.4W total, "use 2.5V 0.42 watt bulbs only"
- Math: 20.4W ÷ 0.42W ≈ 48 bulbs; 120V ÷ 2.5V = 48 -> one 48-bulb series loop. We're gonna have to trust the math on this; I didn't count them.
- Plug has two 3A glass fuses behind a sliding door
- The shunt: wire wrapped around the filament posts, with an insulating oxide coating (in theory, but I wasn't able to verify on my strand)
  - Filament burns out -> the full ~120V lands on that one bulb -> breaks through the coating, welds the shunt closed -> the rest stay lit
  - Shunt doesn't close -> one dead bulb kills the whole string
- The feedback loop problem: every closed shunt raises the voltage on every surviving bulb (48 bulbs -> 2.5V each; 10 shorted -> 38 bulbs at ~3.2V)
  - Hotter bulbs burn out sooner -> more shunts close -> voltage climbs again, kaboom (or rather ᵏᵃᵇᵒᵒᵐ)

## Troubleshooting

1. Tried different outlets - still dark
2. Visually inspected bulbs - yup, those are bulbs
3. Pulled both fuses - yup, still good
   - It was at this point that I had to pull out the big guns (the multimeter)
   ![The Volmate VOL880 multimeter held in hand, dial on OFF, with continuity, resistance and voltage ranges around the dial](/assets/img/posts/mini-xmas-tree-lights/multimeter.jpg)
4. Gave up for several days to work on something else
5. Decided it would be much easier to test things if I actually removed the lights from the tree. 
6. Claude explained that I should do a binary search to figure out the bad bulb. I got offended that it decided to explain how to do a binary search instead of just telling me to do a binary search.
7. Tested the midpoint socket - two prongs in the socket and two prongs in the plug. Two of each = 4 combinations. Both paths read as open. 
   - Did a test against the first bulb from the plug to make sure the methodology and the multimeter were correct. They were.
8. Found a burnt bulb! Swapped in another bulb that looked good from the strand.
9. Moved on to test the next section - the readings were inconsistent and the display started to dim when the prongs were in contact with the well... contacts.
10. Noticed the car-battery icon in the bottom left of the display
   - Assumed it was just part of the display
   - The multimeter's own 9V battery was dying (It's probably ten years old at this point and I've used it a handful of times at most)
   - Every reading so far was called into question, including "both paths read as open"
   - Seemed like a "who watches the watchmen" kind of situation. {% include emoji.html name="spiderman-left" %}{% include emoji.html name="spiderman-right" %}
11. Side quest: considered switching to an LED strand rather than go on trying to fix it
    - [Technology Connections](https://www.youtube.com/watch?v=oy7BrKNmZAQ): colored LEDs look harsh and oversaturated (narrow band of wavelengths); colored incandescents are broad-spectrum warm light through tinted glass
    - Frankly, I'm not sure I could tell the difference
    - Decided to fix it with cheap bulbs first
12. Borrowed bulb left an empty socket, so the string couldn't light anyway - time to buy bulbs. I was also tired of probing the sockets like some sort of perverted alien and took Claude up on its suggestion to get a dedicated Christmas light tool called a LightKeeper Pro
13. Waited a few days before I ran to the stores to go buy some 9V batteries and the bulbs. Conveniently, the local Ace Hardware had torn down their battery stand and all the batteries were thrown in baskets, with no apparent organization, leading me to stand there and sort through them by hand 10 minutes before their closing time. Got the LightKeeper Pro. No incandescent bulbs though; had to get those at Home Depot.
14. Filled the empty socket with a good 2.5V bulb and plugged it in - still dark
15. Tried the LightKeeper Pro "quick fix" - still dark

    {% include figure.html src="/assets/img/posts/mini-xmas-tree-lights/lightkeeper-pro.jpg" alt="The red LightKeeper Pro held by its grip on a wooden table, trigger underneath and a tapered nose at the front" caption="It’s not until this moment that I’m writing this post and taking a picture of the tool that I realize there’s a nifty bottle opener looking metal piece at the front that looks like it could be used to remove the bulbs from the sockets. All that pain in my nails for no reason, I guess." %}

    - This is a really cool idea. It sends a burst every time you pull the trigger in an attempt to force the shunts to close. I say attempt because it obviously didn't work here.
    - Unplugged the strand, pulled a bulb out, plugged the tool into the socket, pulled the trigger 30 times, put the bulb back, plugged the strand in
16. Traced the string with the LightKeeper's non-contact voltage detector (sounded like a heart monitor in a hospital). Voltage stopped at the socket of the visibly burned-out bulb (blackened, filament gone)
    - I couldn't see anything wrong with the socket.
17. Replaced the bulb at that spot, plugged it in - still dark
18. Repeated steps 16 and 17 four more times! - still dark
    - The first three, I thought it was just an old strand with several burnt out bulbs. 
    - By the fifth, I was very suspicious and bunched up the whole strand so I could see everything. When I plugged it in, there was a flash! 
19. Never figured out if there was a cascading failure or some other unexorcised gremlin
    - Possible culprits: years of dead bulbs with closed shunts (dark but conducting, easy to miss); maybe several shunts closed at once when I pulled the trigger
20. Retired the string - it had eaten several new bulbs, and a new one costs a few dollars

## Lessons

- Verify the test equipment before trusting its readings
- The visible burned-out bulb was likely a symptom; the real problem was the whole string wearing out (probably)
- Know when to stop: a $10 string vs hours chasing a cascading failure (and hours writing this post)

## Cost

| Item | Cost |
|---|---|
| LightKeeper Pro | ~$30 + tax|
| Home Depot bulb replacements | ~$5 + tax|
| 9V battery for the meter | ~$3.50 + tax|
| Gas | ??? |
| Time | priceless | 
| Experience | Mastercard | 
| Total | Worth It |
