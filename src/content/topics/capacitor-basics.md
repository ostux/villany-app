## Töltés és villamos tér

Villamos teret **nyugvó töltések** hoznak létre. A részecskék lehetnek pozitív és negatív töltésűek. A töltés jele $Q$, mértékegysége az **amperszekundum** (As), más néven **coulomb** (C).

$$Q = I \cdot t$$

Az **1 C** az elemi töltés $6{,}24 \cdot 10^{18}$-szorosa. A definíció szerint 1 C az a töltésmennyiség, amely 1 A áram esetén 1 másodperc alatt átáramlik a vezető keresztmetszetén.

```example
Példa: 2 A áram 5 másodpercig folyik. Mekkora töltés áramlik át?
$Q = I \cdot t = 2 \cdot 5 = 10$ C
```

### Villamos térerősség

A villamos teret érzékszerveinkkel nem látjuk, de a térbe helyezett töltésre **erővel hat**. Ha a térbe **egységnyi pozitív töltést** teszünk, a rá ható erő a térerősség:

$$E = \frac{F}{Q} \qquad [E] = \frac{\text{V}}{\text{m}}$$

**Homogén** villamos térben két pont között a feszültség:

$$U = E \cdot d$$

ahol $d$ a két pont távolsága.

```example
Példa: 150 V feszültség esik 1 mm távolságra. Mekkora a térerősség?
$E = U/d = 150 / 0{,}001 = 150\,000$ V/m $= 150$ kV/m
```

## Kapacitás

Minden test képes töltést befogadni és tárolni. Ezt a tulajdonságot **kapacitásnak** nevezzük, jele $C$. Egy rendszer kapacitása annál nagyobb, minél több töltés tehető rá kis feszültség mellett:

$$C = \frac{Q}{U} \qquad [C] = \frac{\text{As}}{\text{V}} = \text{F (farad)}$$

> **1 F** kapacitása van annak a rendszernek, amelyre 1 As töltést téve 1 V feszültség lép fel. Az 1 F nagyon nagy érték, ezért a gyakorlatban **µF, nF, pF** értékekkel találkozunk.

A kapacitás **csak a szerkezeti kialakítástól és a dielektrikumtól** függ, nem a töltéstől vagy a feszültségtől. Minden testnek van kapacitása!

## A kondenzátor

A **kondenzátor** töltés tárolására készített alkatrész. Legegyszerűbb alakja a **síkkondenzátor**: két párhuzamos fémlemez (**fegyverzet**) között szigetelő anyag (**dielektrikum**) van.

$$C = \varepsilon_0 \cdot \varepsilon_r \cdot \frac{A}{d}$$

| Jel | Jelentés |
|---|---|
| $A$ | a fegyverzet felülete (m²) |
| $d$ | a fegyverzetek távolsága (m) |
| $\varepsilon_0$ | a vákuum dielektromos állandója: $8{,}86 \cdot 10^{-12}$ As/Vm |
| $\varepsilon_r$ | a dielektrikum relatív dielektromos állandója (szám) |

Nagyobb kapacitáshoz **nagy felület**, **kis távolság** és **nagy $\varepsilon_r$** kell.

```example
Példa: Síkkondenzátor, $A = 100$ cm² $= 0{,}01$ m², $d = 1$ mm, levegő ($\varepsilon_r \approx 1$).
$C = 8{,}86 \cdot 10^{-12} \cdot 0{,}01 / 0{,}001 = 8{,}86 \cdot 10^{-11}$ F $\approx 88{,}6$ pF

Ha a dielektrikum $\varepsilon_r = 4$ (pl. PVC): $C \approx 354$ pF. A kapacitás $\varepsilon_r$-szeresére nő.
```

### Anyagok relatív dielektromos állandója

| Anyag | $\varepsilon_r$ |
|---|---|
| Papír | 1,6 – 2 |
| Polisztirol | 2,5 |
| PVC | 2,8 – 4,5 |
| Polietilén | 2,2 – 2,4 |
| Üveg | 3 – 6 |
| Csillám | 5,6 – 8 |
| Alumínium-oxid | 6 – 9 |
| Kerámiák | 10 – 100 000 |

## Kondenzátorok kialakítása és típusai

A gyártók arra törekednek, hogy adott kapacitás mellett a kondenzátor **minél kisebb** legyen. Ezért vékony fémfólia (alumínium, ezüst) fegyverzetet és vékony, **nagy $\varepsilon_r$-ű** dielektrikumot (műanyag fólia, kerámia, oxidréteg) használnak. A fegyverzeteket **feltekercselik** vagy **több rétegű síkba** rendezik, így az aktív felület csaknem kétszeres.

**Típusok:**

- papír és metallizált papír,
- polisztirol,
- poliészter és metallizált poliészter,
- polipropilén és metallizált polipropilén,
- kerámia (tárcsa vagy cső alakú),
- **elektrolit** kondenzátor.

> **Metallizált** kivitelnél nincs külön fegyverzet: a dielektrikum két oldalára felpárologtatott alumínium vagy ezüst réteg a fegyverzet. Így kisebb a méret.

### Elektrolit kondenzátor

Kis méretben **nagy kapacitást** ad. A **pozitív** fegyverzet bolyhosított alumínium, felületén vékony **Al₂O₃ réteg** a dielektrikum. A negatív fegyverzet az elektrolittal átitatott papír és az alumíniumfólia.

> Az elektrolit kondenzátornak **polaritása van**: csak polaritás helyesen köthető be, fordított bekötéskor tönkremegy! Váltakozó feszültségen csak kifejezetten AC-re készült kondenzátor használható.

### Változtatható kondenzátor

A **forgókondenzátor** (hangolókondenzátor) forgó- és állórészből áll. A forgatással a **hatásos felület**, így a kapacitás változik.

## Rajzjelek

| Megnevezés | Jelentés |
|---|---|
| általános | két párhuzamos lemez |
| polarizált | „+” jelöléssel (elektrolit) |
| változtatható | nyíllal áthúzva |
| az egyik fegyverzet testelt | a külső fegyverzet földelve |
| veszteséges | $C$ és vele párhuzamosan egy $R$ |

## Veszteség, szivárgás

A feltöltött kondenzátor egy idő után **magától kisül**. Ennek oka, hogy a dielektrikum nem tökéletes szigetelő: **szigetelési ellenállása** véges ($R_{sz} = 10^4 \ldots 10^{15}$ Ω, általában $10^6$ Ω felett). Ezt az **átvezetést** a helyettesítő kapcsolásban a $C$-vel **párhuzamos ellenállás** jelöli.

- Az **átvezetési veszteség** egyen- és váltakozó feszültségen egyaránt fellép.
- A **polarizációs veszteség** (a dielektrikum melegedése) csak **váltakozó feszültségen** jelentős.

> A gyakorlatban használt kondenzátorok vesztesége sokkal kisebb, mint egy tekercsé, ezért a kondenzátor majdnem **ideális alkatrész**.

## Fontos katalógusadatok

- **Névleges kapacitás** ($\mu$F, nF, pF) és **tűrés**: a tényleges érték eltérhet a névlegestől.
- **Megengedett legnagyobb feszültség**: ennél nagyobb feszültségnél a kondenzátor **tönkremegy** (átüt). Ez gyakran fontosabb, mint a tűrés!
- **Polaritás** (elektrolitnál).

> **Szimuláció:** a villamos tér és a kondenzátor viselkedése a PhET „Capacitor Lab" és „Charges and Fields" szimulációkkal szemléltethető (online, a böngészőben).
