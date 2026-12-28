---
title: 修理打呼的聖誕老公公
section: tinkering
tags: [christmas, electronics, repair]
description: "維修紀錄：我們家一隻二十幾年的電池聖誕老公公不呼吸了，打呼也有一搭沒一搭，所以我幫他動了一場東尼·史塔克式的開心手術。"
image: /assets/img/posts/snoring-santa/santa-asleep.jpg
image_alt: 重新組好的聖誕老公公睡在小木床上，蓋著綠色緞面滾邊的格紋被子
---

我們家有好幾箱聖誕節的小玩意兒，稀奇古怪的、叫不出名字的，應有盡有，而且這還只是從台灣跨海搬到猶他州之後倖存下來的。不過這一隻對我來說特別不一樣。說是傳家寶有點誇張，但在我的記憶裡，沒有哪個聖誕節少了他。他少說也有二十幾歲了。我不記得確切是什麼時候，總之在過去五年內，他開始不太正常。以前他會發出打呼聲，胸口還會跟著一起一伏。那總是讓我想到我爸，他的鼾聲宏亮到打仗時會害全隊曝露位置（不過這方面我也沒什麼資格說他。謝天謝地謝醫生，世上有 CPAP 呼吸器。）

## 先從簡單的開始

至少這一步我不用 Claude 幫忙。先檢查電池，再檢查接點。三用電表量起來，電池跟新的一樣，電池盒裡的接點也沒有腐蝕。有一點點生鏽，但看起來不太像是問題所在。他吃的是 2 號電池（噁）。該找幫手了。

![電池盒的另一端：連接兩顆電池的金屬片，鉚釘周圍有褐色鏽斑](/assets/img/posts/snoring-santa/battery-contacts-bridge.jpg)

## 幫聖誕老公公脫衣……我是說，拆解

為了看到他的內部構造，我們不得不稍微冒犯一下聖誕老公公。原來他的屁股是用螺絲鎖在床上的（寒冷的早晨我也有同感）。

![聖誕老公公的被子和胸口的墊子掀開後，露出胸口下方接著紅黑電線的銀色小馬達和米白色塑膠齒輪箱，頭下面有個咖啡色盒子，旁邊是電池盒](/assets/img/posts/snoring-santa/before-disassembled.jpg)

現在有空間了，可以把裝電路板的小盒子拆開（照片右下角，有電源開關的那個），再把馬達從聖誕老公公空空的身體裡拿出來。我把開關打開，量電池盒出來的兩條電線之間的電壓：3.2V，沒問題。不過電池盒出來的紅線是接到開關的，所以這樣還沒測到開關。

{% include claude.html text="電壓穩穩停在 3.2V，代表完全沒有電流在流動。電池盒之後的某個地方斷路了。這不是卡死：馬達卡死的話還是會耗電，會把電壓稍微往下拉。" %}

開關從盒子裡拿出來之後，我得先搞清楚哪一邊是開、哪一邊是關。這很簡單：三用電表切到導通檔，兩支探棒各碰一支接腳。開關打開時會嗶（電路接通），關掉時就沒聲音。

{% include figure.html src="/assets/img/posts/snoring-santa/switch-on-position.jpg" alt="從盒子裡拿出來的滑動開關：三支接腳，中間和下面兩支焊著紅線，最上面那支沒有用到，撥桿推向下方" caption="順帶一提，這樣是開" %}

## 抓到兇手了：馬達

{% include figure.html src="/assets/img/posts/snoring-santa/motor-gearbox.jpg" alt="馬達接在米白色塑膠齒輪箱上，看得到裡面的齒輪" caption="馬達和齒輪箱，二十年來第一次離開聖誕老公公的身體。" %}

量馬達兩個接點之間的電阻，結果顯示根本沒有接通。Claude 說馬達內部的接觸可能有死點，建議我用手轉一下馬達，再量一次電阻。轉了 60 度之後，有電阻了！（是電的那種，不是轉不動的那種）

{% include claude.html text="馬達只是轉了一下，就從完全沒讀數變成有讀數，所以它還沒完全壞掉。問題很可能是裡面的接點髒了或磨損了，這也能解釋為什麼他只是有時候會動。" %}

把聖誕老公公的心臟（電池）裝回去之後……他活過來了！！我讓他的心臟跳了幾分鐘，順便把接點磨乾淨一點。

<video controls playsinline preload="none" poster="/assets/img/posts/snoring-santa/santa-working-disassembled-poster.jpg" aria-label="桌上的馬達和齒輪箱，用電線接到床上的電路板、喇叭和電池盒" style="width: 100%; height: auto; border-radius: 12px;"><source src="/assets/img/posts/snoring-santa/santa-working-disassembled.mp4" type="video/mp4"></video>

我開開關關了 10 次，成功 9.5 次。第三次的時候，馬達動了一下下就停了。[關掉再打開](https://www.youtube.com/watch?v=5UT8RkSmN4k)就又好了。

## 結論

<video controls playsinline preload="none" poster="/assets/img/posts/snoring-santa/santa-resurrected-poster.jpg" aria-label="重新組好的聖誕老公公蓋著格紋被子躺在床上，開關已打開" style="width: 100%; height: auto; border-radius: 12px;"><source src="/assets/img/posts/snoring-santa/santa-resurrected.mp4" type="video/mp4"></video>

聖誕老公公復活了，但大概還需要再修一修。組回去之後我又開關了 10 次，他又卡了一次。馬達還是有點接觸不良，需要清潔或直接換一顆。打呼的音質不太好，但八成本來就這樣。反正聖誕節都過了，我決定先照原樣把他組回去，被子就不黏死了，下次比較好拆。

**P.S.** 可惡。重看最後一段影片才發現，他的打呼聲跟肚子的起伏根本沒對上。改天再說吧。
