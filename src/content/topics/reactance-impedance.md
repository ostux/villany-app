## Induktivitás váltakozó áramú körben

Ideális tekercset (ellenállás nélkül) szinuszos feszültségre kapcsolva a Lenz-törvény miatt az áramnak olyan alakban kell változnia, hogy az indukált feszültség minden pillanatban megegyezzen a generátor feszültségével: $u = L \cdot \Delta i / \Delta t$. Az áram **akkor változik a leggyorsabban, amikor éppen nulla**, a csúcsánál pedig a változása nulla.

> **Tanulság:** az induktivitáson folyó áram **90°-ot késik** a feszültséghez képest (vagy: a feszültség 90°-ot siet az áramhoz). Az induktív fogyasztó fázisszöge ezért **+90°**.

Vektordiagramon $i$ és $u$ merőleges egymásra.

### Meddő jelleg

A tekercs az áram növekedése alatt **mágneses energiát vesz fel** ($W = L I^2 / 2$), az áram csökkenése alatt **visszaadja** a generátornak. A két félperiódusban a felvett és visszaadott energia megegyezik, ezért:

- az **átlagos teljesítmény nulla**: nincs hatásos teljesítmény,
- az induktivitás **meddő** (látszólagos) fogyasztó. A $U \cdot I$ szorzat itt **meddő teljesítmény** ($Q$).

### Induktív reaktancia

A feszültség és az áram effektív értékének hányadosa az induktivitásra jellemző állandó, ez az **induktív reaktancia** (induktív meddő ellenállás):

```formula
X_L = \frac{U}{I} = 2\pi f L \qquad [X_L] = \Omega
```

- $X_L$ **egyenesen arányos** a frekvenciával és az induktivitással.
- **Egyenfeszültségen** ($f = 0$): $X_L = 0$, a tekercs rövidzárként viselkedik (csak a huzal ellenállása számít).
- **Nagyon nagy frekvencián** $X_L \to \infty$: a tekercs szakadásként viselkedik.
- Sorosan kapcsolt tekercsek reaktanciája **összeadódik**, párhuzamosaké **repluszolódik**.

Alkalmazás: különböző frekvenciájú jelek szétválasztása, **veszteségmentes áramkorlátozás** (fojtótekercs).

```example
Példa 1: $L = 1$ H tekercs reaktanciája.
10 Hz: $X_L = 2\pi \cdot 10 \cdot 1 = 62{,}8$ Ω
10 kHz: $X_L = 62{,}8$ kΩ
10 MHz: $X_L = 62{,}8$ MΩ
```

```example
Példa 2: $f = 50$ Hz, $L = 10$ mH, 1 H, 100 H.
$X_L = 3{,}14$ Ω, $314$ Ω, $31{,}4$ kΩ
```

## Kondenzátor váltakozó áramú körben

A kondenzátor az egyik félperiódusban **feltöltődik** (energiát vesz fel), a másikban **kisül** (visszaadja). Ezért az induktivitáshoz hasonlóan **reaktanciaként** viselkedik.

> **Tanulság:** a kondenzátoron folyó áram **90°-ot siet** a feszültséghez képest. A kapacitív fogyasztó fázisszöge ezért **−90°**.

Az áram sietése azzal érthető meg, hogy a kondenzátoron csak akkor van feszültség, ha már töltést vittünk bele, a töltést viszont az áram szállítja: az áramnak **meg kell előznie** a feszültség kialakulását.

A kondenzátor átlagos teljesítménye nulla: **meddő fogyasztó**, $W = C U^2 / 2$ energiát cserél a generátorral.

### Kapacitív reaktancia

```formula
X_C = \frac{1}{2\pi f C} \qquad [X_C] = \Omega
```

- $X_C$ **fordítottan arányos** a frekvenciával és a kapacitással: nagy $f$ vagy nagy $C$ esetén kicsi.
- **Egyenfeszültségen** ($f = 0$): $X_C \to \infty$, a kondenzátor szakadás.
- **Nagyon nagy frekvencián** $X_C \to 0$, rövidzár.
- Sorosan kapcsolt kondenzátorok reaktanciája **összeadódik**, párhuzamosaké **repluszolódik** (itt tehát a reaktanciák úgy viselkednek, mint az ellenállások).

```example
Példa 1: $C = 10$ µF.
10 Hz: $X_C = 1/(2\pi \cdot 10 \cdot 10^{-5}) = 1592$ Ω
10 kHz: $X_C = 1{,}592$ Ω
10 MHz: $X_C = 0{,}00159$ Ω
```

```example
Példa 2: $f = 50$ Hz, $C = 1$ nF, 100 nF, 10 µF.
$X_C = 3{,}18$ MΩ, $31{,}8$ kΩ, $318$ Ω
```

### Az $L$ és a $C$ összehasonlítása

| | Tekercs ($L$) | Kondenzátor ($C$) |
|---|---|---|
| Reaktancia | $X_L = 2\pi f L$ | $X_C = 1/(2\pi f C)$ |
| $f$ növelésekor | nő | csökken |
| Egyenáramon ($f = 0$) | rövidzár | szakadás |
| Fázisszög (az áramhoz képest) | $+90°$ (az áram késik) | $-90°$ (az áram siet) |
| Hatásos teljesítmény | 0 | 0 |

> **Emlékeztető:** *tekercsnél az áram késik, kondenzátornál siet.* (Angolul: **ELI the ICE man**: $L$-nél $U$ (E) előbb jár, mint $I$; $C$-nél $I$ előbb jár, mint $U$.)

## Impedancia

Az $R$, $X_L$ és $X_C$ összefoglaló neve **impedancia**. Jele: $Z$, mértékegysége az ohm. A váltakozó áramú **látszólagos ellenállás**:

| Mennyiség | Jele | Fázisszög | Függ $f$-től? | Reciproka |
|---|---|---|---|---|
| Rezisztancia (ohmos, hatásos ellenállás) | $R$ | $0°$ | nem | $G$ vezetés (konduktancia) |
| Induktív reaktancia | $X_L$ | $+90°$ | igen | $B_L$ szuszceptancia |
| Kapacitív reaktancia | $X_C$ | $-90°$ | igen | $B_C$ szuszceptancia |
| Impedancia | $Z$ | $-90° \ldots +90°$ | igen | $Y$ admittancia |

Az impedancia fázisszöge $-90°$ és $+90°$ között lehet. A soros és párhuzamos elemek eredő impedanciáját **vektoriális (Pitagorasz-típusú) számítással** kell meghatározni, **nem** egyszerű összeadással, ha az elemek között fáziseltérés van (a következő fejezetekben).

*Kiegészítés.* Az $R$ és $X$ között a fáziseltérés 90°, ezért $Z = \sqrt{R^2 + X^2}$. Ez a **derékszögű impedanciaháromszög** alapja.
