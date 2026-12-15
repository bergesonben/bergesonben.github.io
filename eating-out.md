---
layout: section
section: eating-out
title: Eating out
permalink: /eating-out/
---
{% include lang.html %}
<div class="prose about-prices" id="prices" markdown="1">

## About prices

- {{ ui.price_basis }}
- Ranges, cheapest first:{% for r in site.data.prices.ranges %} `{{ r }}`{% unless forloop.last %},{% endunless %}{% endfor %}
- A range includes its low end: $20 exactly is `$20-$30`
- Price says what it cost, not whether it was worth it
- Worth it goes in the `Value` rating, in stars like everything else

</div>
