## A váltakozó áramú teljesítmény

A váltakozó teljesítményt úgy kapjuk, hogy az **összetartozó pillanatnyi** feszültség- és áramértékeket összeszorozzuk ($p = u \cdot i$), és az így kapott pillanatnyi teljesítmények **átlagát** vesszük. A teljesítménygörbe a feszültség **kétszeres frekvenciájával** lüktet. Az átlagot a fázisszög határozza meg:

| Fázisszög | Pillanatnyi teljesítmény | Átlag |
|---|---|---|
| $\varphi = 0°$ (ohmos) | mindig $\geq 0$ | $P = U \cdot I$ (az effektív értékekkel) |
| $\varphi = 90°$ (tiszta $L$ vagy $C$) | szimmetrikus a nullára: fele pozitív, fele negatív | **0** |
| $0° < \varphi < 90°$ (általános $Z$) | a pozitív rész nagyobb | $0$ és $U \cdot I$ között |

A reaktáns elem az egyik félperiódusban felvett energiát a következőben **visszaadja**. Így az $U \cdot I$ szorzat **nem valódi (hatásos) teljesítmény**, csak **látszólagos**.

## A három teljesítmény

Ha az áramkörben reaktáns elem van, háromféle teljesítményt kell megkülönböztetni:

| Teljesítmény | Jele | Mértékegység | Jelentés |
|---|---|---|---|
| **Hatásos** (wattos) | $P$ | **W** | amit az ellenállás ténylegesen felvesz (hő, munka) |
| **Meddő** (reaktív) | $Q$ | **VAr** (var) | amit a reaktáns elem felvesz, majd visszaad |
| **Látszólagos** | $S$ | **VA** | az előző kettő vektoros eredője |

Ha a **soros R-L** kör feszültségvektorait a közös árammal megszorozzuk, **teljesítményháromszöget** kapunk: a befogók $P$ és $Q$, az átfogó $S$, a $P$ és $S$ közötti szög $\varphi$. (Párhuzamos kapcsolásnál a közös mennyiség a feszültség, azzal szorozzuk az áramokat.)

```formula
S = U \cdot I \qquad P = U \cdot I \cdot \cos\varphi = S \cdot \cos\varphi \qquad Q = U \cdot I \cdot \sin\varphi = S \cdot \sin\varphi
```

```formula
S^2 = P^2 + Q^2 \qquad \cos\varphi = \frac{P}{S}
```

A $\cos\varphi$ a **teljesítménytényező**. Értéke 0 és 1 között van: $\cos\varphi = 1$ tisztán ohmos fogyasztónál, $\cos\varphi = 0$ tiszta reaktanciánál.

> **Wattmérő:** a váltakozó áramú körbe kötött wattmérő a $\cos\varphi$-t automatikusan érzékeli, ezért a **hatásos teljesítményt** ($P = U \cdot I \cdot \cos\varphi$) mutatja. Az $U$ és $I$ külön mért értékéből számolt szorzat a **látszólagos** teljesítmény.

*Kiegészítés.* Az ellenállásra és reaktanciára vonatkozó átalakítások: $P = I^2 \cdot R$, $Q = I^2 \cdot X$, $S = I^2 \cdot Z$.

```example
Példa (soros RL, kerek számokkal): $R = 30$ Ω, $X_L = 40$ Ω, $U = 100$ V.
$Z = 50$ Ω, $I = 2$ A, $\cos\varphi = R/Z = 0{,}6$
$P = I^2 R = 120$ W, $Q = I^2 X_L = 160$ VAr, $S = U \cdot I = 200$ VA
Ellenőrzés: $120^2 + 160^2 = 40\,000 = 200^2$ ✓
```

### Példa: villanymotor

```example
Példa: villanymotor, $U = 230$ V, $f = 50$ Hz, $I = 5{,}8$ A, $\cos\varphi = 0{,}62$ (névleges adatok).
$S = U \cdot I = 230 \cdot 5{,}8 = 1334$ VA
$P = S \cdot \cos\varphi = 1334 \cdot 0{,}62 = 827{,}08$ W
$\varphi = \arccos 0{,}62 = 51{,}68°$, $Q = S \cdot \sin\varphi = 1334 \cdot 0{,}7846 = 1046{,}7$ VAr
Ellenőrzés: $\sqrt{827{,}08^2 + 1046{,}7^2} = 1334$ VA ✓
```

A diák a meddő teljesítményt 1048,79 VAr-nak adják, mert $\varphi$-t 51,6°-ra kerekítették. A pontos érték 1046,7 VAr.

### Példa: generátor

```example
Példa: váltakozó áramú generátor, $U = 230$ V, $I = 250$ A, a hálózat $\cos\varphi = 0{,}8$.
$P = 230 \cdot 250 \cdot 0{,}8 = 46$ kW
$\varphi = 36{,}87°$, $Q = 230 \cdot 250 \cdot 0{,}6 = 34{,}5$ kVAr
$S = 230 \cdot 250 = 57{,}5$ kVA
Ellenőrzés: $57{,}5^2 = 3306{,}25$ és $34{,}5^2 + 46^2 = 1190{,}25 + 2116 = 3306{,}25$ ✓
```

> **Ökölszabály (kiegészítés):** a **generátor és a vezetékek** a látszólagos teljesítményre ($S$, azaz az áramra) vannak méretezve, a fogyasztó viszont csak a hatásos teljesítményt ($P$) fizeti meg. Ezért fontos a nagy $\cos\varphi$.

## Összefüggés a méréssel

*Kiegészítés (kapcsolat a fogyasztásmérővel).* A lakossági fogyasztásmérő a **hatásos energiát** (kWh) méri. Az ipari fogyasztóknál a **meddő energiát** (kVArh) is mérik, és a túlzott meddő fogyasztást **díjazzák** (lásd a *Fogyasztásmérők* leckét és a *Fázisjavítás* témakört).

## Összefoglalás

- $S = U \cdot I$ [VA], $P = U \cdot I \cdot \cos\varphi$ [W], $Q = U \cdot I \cdot \sin\varphi$ [VAr].
- $S^2 = P^2 + Q^2$ (teljesítményháromszög), $\cos\varphi = P/S$ a teljesítménytényező.
- Az ellenállás hatásos, a tekercs és a kondenzátor meddő teljesítményt jelent.
- A wattmérő a hatásos teljesítményt mutatja.
