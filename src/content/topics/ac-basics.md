## Váltakozó feszültség és áram

Azt a feszültséget, amelynek nemcsak a **nagysága**, hanem az **iránya (polaritása)** is változik, **váltakozó feszültségnek** nevezzük. A hatására kialakuló áram a **váltakozó áram** (angolul Alternating Current), jele: **AC**.

Az időbeli lefutás szerint lehet:

- állandó nagyságú egyenfeszültség (DC),
- változó nagyságú, de irányát nem váltó (lüktető) egyenfeszültség,
- **szinuszos** váltakozó feszültség (a hálózat is ilyen),
- általános (pl. négyszög, háromszög alakú) váltakozó feszültség.

Ebben a fejezetben a **szinuszos** váltakozó feszültséggel foglalkozunk.

## Csúcsérték, periódusidő, frekvencia

A szinuszos feszültség **pillanatértéke** pillanatról pillanatra változik. A pillanatértékeket **kis betűvel** jelöljük ($u$, $i$).

- **Csúcsérték (amplitúdó):** a legnagyobb pillanatérték. Jelölései: $U_0$, $U_p$ (peak), $\hat{U}$. A két csúcs közötti érték a **csúcstól csúcsig** érték ($U_{pp} = 2 U_p$).
- **Periódusidő** ($T$): két azonos fázisú pont közötti idő, vagyis egy teljes lefutás ideje. Mértékegysége s.
- **Frekvencia** ($f$): az 1 s alatti periódusok száma. Mértékegysége **Hz (hertz)**, $1\ \text{Hz} = 1/\text{s}$.

```formula
T = \frac{1}{f} \qquad f = \frac{1}{T}
```

| Jelenség | Frekvencia |
|---|---|
| Hálózati feszültség (Európa) | **50 Hz** |
| Hangfrekvenciás rezgések | 20 Hz – 20 kHz |
| Rádiófrekvenciás rezgések | 100 kHz – 100 GHz |

```example
Példa: a hálózati feszültség frekvenciája 50 Hz.
$T = 1/f = 1/50 = 0{,}02$ s $= 20$ ms. Másodpercenként tehát 50 teljes periódus játszódik le.
```

## A szinuszos jel leírása

Forgó vektorral képzelhetjük el: egy $U_0$ hosszúságú vektor egyenletesen forog, a függőleges vetülete adja a pillanatértéket. Egy periódus alatt egy teljes körülfordulás (360°, vagyis $2\pi$) történik.

```formula
u = U_0 \cdot \sin(\omega t + \varphi) \qquad \omega = 2\pi f \qquad [\omega] = \frac{\text{rad}}{\text{s}}
```

- $\omega$ a **körfrekvencia** (szögsebesség). Mivel $T$ idő alatt $360°$ ($2\pi$) a fordulat: $\omega \cdot T = 2\pi$.
- $\varphi$ a **kezdőfázis** (fázisszög): a jel eltolódása az időpont-nulla helyzethez képest.

```example
Példa: 50 Hz-es hálózati feszültség, $U_p = 325{,}27$ V.
$\omega = 2\pi \cdot 50 = 314{,}16$ rad/s
$t = 2{,}5$ ms-nál: $\omega t = 0{,}7854$ rad $= 45°$, $u = 325{,}27 \cdot \sin 45° = 230$ V
```

Egy szinuszos váltakozó feszültségnek tehát három jellemzője van: **amplitúdó**, **frekvencia**, **fázis**.

### Fáziseltérés

Két azonos frekvenciájú jel **fáziseltérése** (fázisszöge) $\varphi$ megmutatja, mennyivel van eltolva az egyik a másikhoz képest. Az eltolódás időben is megadható:

```formula
\varphi = 360° \cdot \frac{\Delta t}{T}
```

```example
Példa: 50 Hz-nél az áram 5 ms-ot késik a feszültséghez képest.
$\varphi = 360° \cdot 5 / 20 = 90°$ (az áram 90°-ot késik)
```

**Megállapodás:** a fázisszöget mindig az **áramhoz viszonyítjuk**. Ha a feszültség az árammal szemben **siet**, a fázisszög pozitív, ha **késik**, negatív.

### Vektordiagram, vektorok összegzése

Az azonos frekvenciájú szinuszos mennyiségeket **vektorokkal (fazorokkal)** ábrázoljuk. A vektor hossza az érték (effektív vagy csúcs), a szöge a fázis. Az összegzés a vektorok **vektoriális összeadása** (paralelogramma vagy láncszerű rajzolás). **Különböző fázisú feszültségek számtani összege nem azonos az eredővel!**

```example
Példa: $U_1 = 3$ V és $U_2 = 4$ V, de $90°$-os fáziseltéréssel. Az eredő nem 7 V, hanem
$U = \sqrt{3^2 + 4^2} = 5$ V.
```

## Csúcsérték és effektív érték

Az **effektív érték** az az egyenfeszültség, amely adott ellenálláson **ugyanakkora hőteljesítményt** hoz létre, mint maga a váltakozó feszültség. Szinuszos jelnél:

```formula
U_{eff} = \frac{U_p}{\sqrt{2}} \qquad U_p = U_{eff} \cdot \sqrt{2} \qquad \frac{1}{\sqrt{2}} \approx 0{,}707
```

Ugyanez érvényes az áramra: $I_p = I_{eff} \cdot \sqrt{2}$. A $\sqrt{2}$ csak **szinuszos** jelalakra érvényes.

> A megadott **230 V** hálózati feszültség **effektív érték** (mindig). A műszerek is effektív értéket mutatnak.

```example
Példa: mekkora a 230 V-os hálózat csúcsértéke?
$U_p = 230 \cdot \sqrt{2} = 325{,}3$ V, a csúcstól csúcsig érték $\approx 650$ V.
A 400 V-os vonali feszültség csúcsértéke: $400 \cdot \sqrt{2} \approx 566$ V.
```

*Kiegészítés (tankönyv).* A szigetelések átütési szilárdságát a **csúcsértékre** kell méretezni, nem az effektívre. Ezért kell a 230 V-os hálózathoz legalább 325 V-ot elviselő alkatrész (kondenzátor!).

## Ellenállás váltakozó áramú körben

Ellenállásra váltakozó feszültséget kapcsolva az áram **pontosan követi** a feszültséget: nincs fáziseltérés ($\varphi = 0°$). Azt mondjuk: **az áram fázisban van a feszültséggel**. Az Ohm-törvény effektív értékekre érvényes:

```formula
I = \frac{U}{R}
```

### Teljesítmény ellenálláson

A pillanatnyi teljesítmény $p = u \cdot i$ mindig **pozitív** (két pozitív vagy két negatív szám szorzata), és a feszültség **kétszeres frekvenciájával** lüktet nulla és $P_0$ között. Az átlaga a csúcs fele:

```formula
P = \frac{P_0}{2} = \frac{U_0 \cdot I_0}{2} = \frac{U_0}{\sqrt{2}} \cdot \frac{I_0}{\sqrt{2}} = U \cdot I
```

Az ellenálláson tehát az **effektív értékekkel** ugyanúgy számolunk, mint egyenáramnál: $P = U \cdot I = I^2 R = U^2 / R$. Ez a **hatásos teljesítmény**.

```example
Példa: 230 V-ra kötött $R = 46$ Ω ellenállás.
$I = 230 / 46 = 5$ A, $P = 230 \cdot 5 = 1150$ W. A csúcsáram: $5 \cdot \sqrt{2} = 7{,}07$ A, a csúcsteljesítmény: $P_0 = 2 \cdot 1150 = 2300$ W.
```

## Összefoglalás

- Szinuszos mennyiség: $u = U_0 \sin(\omega t + \varphi)$, $\omega = 2\pi f$, $T = 1/f$.
- $U_{eff} = U_p / \sqrt{2}$. A 230 V effektív érték, csúcsértéke 325 V.
- Ellenálláson **nincs fáziseltérés**, $P = U \cdot I$.
- Különböző fázisú mennyiségeket **vektorosan** kell összeadni.
