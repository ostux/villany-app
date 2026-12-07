## Soros R-L-C kapcsolás

Mindhárom elem megtalálható. Soros kapcsolásban az áram közös, a feszültségek:

- $U_R$ **fázisban** van az árammal,
- $U_L$ az áramhoz képest **90°-ot siet**,
- $U_C$ az áramhoz képest **90°-ot késik**.

Az $U_L$ és $U_C$ **egy egyenesbe esik, de ellentétes irányú**, ezért **kivonjuk** egymásból. Az eredménnyel kell vektorosan összegezni az $U_R$-t:

```formula
U = \sqrt{U_R^2 + (U_L - U_C)^2}
```

Az impedanciaháromszögben $R$ a vízszintes, $X_L - X_C$ a függőleges befogó:

```formula
Z = \sqrt{R^2 + (X_L - X_C)^2} \qquad \operatorname{tg}\varphi = \frac{X_L - X_C}{R} \qquad \cos\varphi = \frac{R}{Z}
```

- Ha $X_L > X_C$: az áramkör **induktív** jellegű, $\varphi > 0$ (az áram késik).
- Ha $X_L < X_C$: az áramkör **kapacitív** jellegű, $\varphi < 0$ (az áram siet).
- Ha $X_L = X_C$: **rezonancia**.

$Z$ és $\varphi$ a **frekvenciától függ**, mert $X_L$ és $X_C$ is.

```example
Példa (a diákon szereplő számok alapján rekonstruálva): $R = 100$ Ω, $L = 1$ mH, $C = 3{,}3$ nF, $f = 100$ kHz, $U = 2$ V.
$X_L = 628$ Ω, $X_C = 482$ Ω, $Z = \sqrt{100^2 + (628 - 482)^2} = 177$ Ω
$I = U/Z = 2/177 = 11{,}3$ mA
$U_L = I \cdot X_L = 7{,}1$ V, $U_C = I \cdot X_C = 5{,}45$ V (mindkettő **nagyobb** a 2 V-os generátorfeszültségnél!)
$U_R = I \cdot R = 1{,}13$ V
Ellenőrzés: $\sqrt{1{,}13^2 + (7{,}1 - 5{,}45)^2} = 2$ V ✓
Fázisszög: $\operatorname{tg}\varphi = 146/100 \Rightarrow \varphi = 55{,}6°$ (induktív)
```

*A diák nem közlik a feladatszöveget; a paramétereket a megadott eredményekből rekonstruáltuk. A kerekítés miatt $U_L$ 7,09 vagy 7,10 V.*

## Soros rezgőkör, feszültségrezonancia

Van olyan frekvencia, ahol $U_L = U_C$. Ez a **feszültségrezonancia**, az áramkör a **soros rezgőkör**. Ilyenkor $X_L = X_C$, a reaktanciák **kioltják egymást**:

- $Z = R$ (az impedancia **minimális**),
- $\varphi = 0°$ (az áramkör **ohmos** viselkedésű),
- az áram **maximális**: $I = U/R$,
- a teljes generátorfeszültség az ellenálláson esik: $U_R = U$.

Az $R$ ellenállást általában nem építik be külön: az induktivitás és a kondenzátor **veszteségi ellenállása** adja.

### Rezonanciafrekvencia (Thomson-képlet)

Az $X_L = X_C$ feltételből, $2\pi f L = \dfrac{1}{2\pi f C}$:

```formula
f_0 = \frac{1}{2\pi\sqrt{L \cdot C}} \qquad [f_0] = \text{Hz}
```

Ez a **Thomson-képlet**. A rezonanciafrekvencia csak $L$-től és $C$-től függ, $R$-től **nem**.

```example
Példa: $L = 1$ mH, $C = 3{,}3$ nF.
$f_0 = 1/(2\pi\sqrt{10^{-3} \cdot 3{,}3 \cdot 10^{-9}}) = 87{,}6$ kHz
```

```example
Példa: 50 Hz-es rezonanciához $C = 10$ µF mellé mekkora $L$ kell?
$L = 1/((2\pi f)^2 C) = 1/(314{,}16^2 \cdot 10^{-5}) = 1{,}013$ H
```

### A frekvenciafüggés

| Frekvencia | Viselkedés |
|---|---|
| $f < f_0$ | **kapacitív**: $Z$ nagy, $\varphi < 0$ |
| $f = f_0$ | **ohmos**: $Z = R$ (minimum), $\varphi = 0$ |
| $f > f_0$ | **induktív**: $Z$ nő, $\varphi > 0$ |

### Feszültségtúllendülés

A soros rezgőkör $L$ és $C$ eleme a **generátorfeszültség többszörösére** is felléphet. Rezonanciánál $U_L = U_C = I \cdot X$, ahol $I = U/R$, tehát

```formula
U_L = U_C = \frac{X}{R} \cdot U
```

Ha $X \gg R$ (kis veszteség), akkor $U_L = U_C \gg U$. Ez veszélyes lehet: **a szigetelés vagy a kondenzátor átüthet**.

```example
Példa (kiegészítés): $R = 10$ Ω, $L = 10$ mH, $C = 1$ µF, $U = 10$ V.
$f_0 = 1/(2\pi\sqrt{0{,}01 \cdot 10^{-6}}) = 1591{,}5$ Hz, $X_L = X_C = 100$ Ω
$I = U/R = 1$ A, $U_L = U_C = 1 \cdot 100 = 100$ V: tízszerese a generátorfeszültségnek.
```

```example
Példa (kiegészítés): $R = 20$ Ω, $L = 100$ mH, $C = 100$ µF a 230 V / 50 Hz hálózatra.
$X_L = 31{,}4$ Ω, $X_C = 31{,}8$ Ω, $Z = 20{,}0$ Ω (majdnem rezonancia), $I = 11{,}5$ A
$U_L = 361$ V, $U_C = 366$ V: a kondenzátoron a hálózati feszültségnél nagyobb feszültség esik!
```

> **Gyakorlati figyelmeztetés:** a **hálózati kompenzáló kondenzátor** és a tekercs (pl. motor, fojtó) **soros rezonanciába** kerülhet, ezért a névleges feszültséget és a kondenzátor megfelelő kiválasztását mindig ellenőrizni kell.

## Párhuzamos R-L-C kapcsolás

Párhuzamos kapcsolásban a **feszültség közös**, az áram három ágra oszlik:

- $I_R$ fázisban a feszültséggel,
- $I_C$ a feszültséghez képest **90°-ot siet**,
- $I_L$ a feszültséghez képest **90°-ot késik**.

Az $I_L$ és $I_C$ egy egyenesbe esik, ellentétes irányú, ezért különbségüket kell vektorosan összegezni $I_R$-rel. Az admittanciaháromszög alapján:

```formula
I = \sqrt{I_R^2 + (I_L - I_C)^2} \qquad Y = \sqrt{G^2 + (B_L - B_C)^2}
```

```formula
Z = \frac{1}{\sqrt{\dfrac{1}{R^2} + \left(\dfrac{1}{X_L} - \dfrac{1}{X_C}\right)^2}}
```

```example
Példa (kiegészítés): $R = 100$ Ω, $X_L = 50$ Ω, $X_C = 100$ Ω.
$1/R = 0{,}01$ S, $1/X_L = 0{,}02$ S, $1/X_C = 0{,}01$ S
$Y = \sqrt{0{,}01^2 + (0{,}02 - 0{,}01)^2} = 0{,}01414$ S, $Z = 1/Y = 70{,}7$ Ω
$\operatorname{tg}\varphi = (I_L - I_C)/I_R = 1 \Rightarrow \varphi = 45°$ (az áram késik, mert $I_L > I_C$)
```

## Párhuzamos rezgőkör, áramrezonancia

Ahol $X_L = X_C$, az $I_L$ és $I_C$ **azonos nagyságú, de ellentétes irányú**, eredőjük nulla: **áramrezonancia**. Ugyanaz a **Thomson-képlet** adja a rezonanciafrekvenciát:

```formula
f_0 = \frac{1}{2\pi\sqrt{L \cdot C}}
```

Rezonanciánál a párhuzamos rezgőkör:

- impedanciája **maximális**: $Z = R$ (rezonancia-ellenállás),
- az áramkör **ohmos**, $\varphi = 0°$,
- a főági áram **minimális**: $I = U/R$.

> **Összefoglalva:** *soros* rezgőkörnél **feszültség**-, *párhuzamosnál* **áram**rezonancia van. A rezonanciafrekvencia mindkettőnél a Thomson-képletből jön. Soros rezgőkörnél $Z$ **minimális**, párhuzamosnál **maximális**.

### Áramtúllendülés

Párhuzamos rezgőkörnél a tekercsen és a kondenzátoron **nagyobb áram folyhat**, mint a főágban. Ezt a **tekercs huzalkeresztmetszetének** meghatározásakor figyelembe kell venni!

```example
Példa (kiegészítés): $R = 1$ kΩ, $L = 10$ mH, $C = 1$ µF, $U = 10$ V.
$f_0 = 1591{,}5$ Hz, $X_L = X_C = 100$ Ω
$I_R = 10$ mA (ez a főági áram), $I_L = I_C = 10/100 = 100$ mA: tízszerese a főági áramnak.
```

### Alkalmazás

A rezgőköröket **meghatározott frekvenciák kiválasztására, illetve kiszűrésére** használják. A párhuzamos rezgőkört gyakrabban: ilyen alkotja például a **rádióvevő állomásválasztóját**, amely az antennán beérkező sokféle jel közül a kívántat választja ki. Frekvenciafüggő feszültségosztóban a kimeneten a rezonanciafrekvencián éles csúcs jelenik meg.

*Kiegészítés.* A rezgőkör **jósági tényezőjével** ($Q$) és **hullámellenállásával** a tantárgy keretében nem foglalkozunk (a tankönyv ide vonatkozó részei kimaradnak).

## Összefoglalás

| | Soros RLC | Párhuzamos RLC |
|---|---|---|
| Eredő | $Z = \sqrt{R^2 + (X_L - X_C)^2}$ | $Y = \sqrt{G^2 + (B_L - B_C)^2}$ |
| Közös mennyiség | áram | feszültség |
| Rezonancia fajtája | feszültségrezonancia | áramrezonancia |
| Rezonanciánál $Z$ | **minimum** ($= R$) | **maximum** ($= R$) |
| Rezonanciafrekvencia | $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$ | ugyanaz |
| Veszély | $U_L$, $U_C$ nagyobb lehet $U$-nál | $I_L$, $I_C$ nagyobb lehet $I$-nél |
