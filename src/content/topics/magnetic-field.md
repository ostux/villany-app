## A mágneses tér

A tér azon részét, ahol **mágneses kölcsönhatás** mutatható ki, mágneses térnek (mezőnek) nevezzük. Mágneses kölcsönhatás tapasztalható **áramjárta vezetékek** és **állandó (permanens) mágnesek** körül.

A mágneses teret **indukcióvonalakkal** szemléltetjük. A vonalak sűrűsége a tér erősségét, a nyíl az irányát mutatja.

> Az indukcióvonalak a villamos tér erővonalaival ellentétben **mindig zártak**, nincs kezdetük és végük.

### Állandó mágnes

- Az indukcióvonalak az **északi (É)** pólusból indulnak a téren át a **déli (D)** pólus felé, a mágnes belsejében záródnak.
- A két pólus között van egy **semleges vonal**, ahol nincs mágneses kölcsönhatás.
- A pólusok **mindig csak együtt** léteznek: egy mágnest eltörve két kisebb, két-két pólusú mágnest kapunk.
- **Az egynemű pólusok taszítják, a különneműek vonzzák egymást.**

### Áramjárta vezeték mágneses tere

Az áramjárta vezetőt a mágneses tér **örvényszerűen** (körbe) veszi körül. Az irányt a **jobbkéz- (csavar-) szabály** adja: ha a csavart az áram irányában haladtatjuk, a forgatás iránya megegyezik az indukcióvonalak irányával.

- Rajzokon az áram irányát **⊗** (befelé folyik a rajz síkjába) és **⊙** (kifelé folyik) jelöli.
- **Azonos irányú** áramú párhuzamos vezetők **vonzzák**, **ellentétes irányúak taszítják** egymást.

### Tekercs mágneses tere

A **szolenoid** (hosszú, többmenetes tekercs) tere olyan, mint egy rúdmágnesé: az egyik végén kilépnek, a másikon belépnek az indukcióvonalak.

**Jobbkéz-szabály tekercsre:** ha az ujjak az áram irányába mutatnak, a kinyújtott **hüvelykujj az északi pólus** felé mutat.

## A mágneses tér jellemzői

### Gerjesztés és térerősség

- **Gerjesztés:** $\Theta = N \cdot I$ ($N$ a menetszám, $I$ az áram)
- **Mágneses térerősség:**

```formula
H = \frac{\Theta}{l} = \frac{N \cdot I}{l} \qquad [H] = \frac{\text{A}}{\text{m}}
```

ahol $l$ a tekercs (mágneses út) hossza.

```example
Példa: Légmagos szolenoid, $N = 10$, $I = 0{,}2$ A, $l = 10$ mm.
$H = 10 \cdot 0{,}2 / 0{,}01 = 200$ A/m
```

### Mágneses indukció

A térerősség nem függ a közegtől, ezért gyakrabban használjuk a **$B$ indukciót**:

```formula
B = \mu \cdot H, \qquad \mu = \mu_0 \cdot \mu_r \qquad [B] = \text{T (tesla)} = \frac{\text{Vs}}{\text{m}^2}
```

- $\mu_0 = 4\pi \cdot 10^{-7}$ Vs/Am: a vákuum (levegő) permeabilitása
- $\mu_r$: relatív permeabilitás. Légmagnál 1, vasmagnál több száz vagy ezer.

```example
Példa: az előző tekercs indukciója légmaggal és $\mu_r = 500$ vasmaggal.
Levegő: $B = \mu_0 H = 4\pi \cdot 10^{-7} \cdot 200 \approx 251$ µT
Vasmaggal: $B = 500 \cdot 251\ \mu\text{T} \approx 125{,}7$ mT
```

### Fluxus

A **fluxus** a felületen áthaladó összes indukcióvonal:

```formula
\Phi = B \cdot A \qquad [\Phi] = \text{Vs} = \text{Wb (weber)}
```

Itt már számít a **tekercs átmérője** (a keresztmetszet $A$), míg $H$-t és $B$-t nem befolyásolja.

```example
Példa: a szolenoid átmérője 8 mm, vasmaggal. $A = d^2\pi/4 = 50{,}2$ mm²
$\Phi = B \cdot A = 125{,}7 \cdot 10^{-3} \cdot 50{,}2 \cdot 10^{-6} \approx 6{,}3$ µWb
```

## Elektromágnes

Az **elektromágnes** vasmagos tekercs: az árammal gerjesztett mágneses tér a vasmag miatt sokszorosára nő. Alkalmazásai: elektromos csengő, relé, daru-emelőmágnes, hangszedő és mikrofon (dinamikus átalakítók), magnetofonfej.

## Kiegészítések (tankönyv)

*A következő részek a Gergely-tankönyvben szerepelnek, az előadás-diák nem tárgyalják részletesen.*

### Erőhatás áramjárta vezetőre

Mágneses térben lévő, árammal átjárt vezetőre **erő** hat. Ez a **villanymotorok** működési elve.

```formula
F = B \cdot I \cdot l \cdot \sin\alpha
```

Ha a vezető merőleges a térre ($\alpha = 90°$): $F = B \cdot I \cdot l$.

```example
Példa: $B = 0{,}5$ T, $I = 20$ A, $l = 0{,}1$ m, merőleges elrendezés.
$F = 0{,}5 \cdot 20 \cdot 0{,}1 = 1$ N
```

### Mágneses kör

A vasmagos mágneses kör az Ohm-törvény mintájára írható le: a gerjesztés a „feszültség", a fluxus az „áram", a **mágneses ellenállás** pedig az „ellenállás":

$$\Theta = \Phi \cdot R_m, \qquad R_m = \frac{l}{\mu \cdot A}$$

A **légrés** nagy mágneses ellenállást jelent, ezért lecsökkenti a fluxust.

### Ferromágneses anyagok, hiszterézis

A vas és ötvözetei (ferromágneses anyagok) $\mu_r$ értéke nagy, de **nem állandó**: függ a mágnesezettségtől. A mágnesezési görbe nem fordítható vissza teljesen:

- **Remanens indukció** ($B_r$): megmarad az indukció a gerjesztés megszűnése után is.
- **Koercitív erő** ($H_c$): az ellentétes térerősség, amely az indukciót nullára viszi.
- **Lágymágneses** anyag (kis $H_c$): transzformátor, tekercsmag. **Keménymágneses** anyag (nagy $H_c$): állandó mágnes.

Váltakozó mágnesezésnél a hiszterézis **hiszterézis-veszteséget** okoz (a vasmag melegszik).
