## Soros R-C kapcsolás

Soros kapcsolásban az áram közös. Az ellenálláson a feszültség **fázisban** van az árammal, a kondenzátoron **90°-ot késik** (az áram siet). A két feszültség derékszögű háromszöget alkot:

```formula
U = \sqrt{U_R^2 + U_C^2} \qquad Z = \sqrt{R^2 + X_C^2}
```

A fázisszög **negatív** (az áram siet a feszültséghez képest):

```formula
\operatorname{tg}\varphi = -\frac{X_C}{R} \qquad \cos\varphi = \frac{R}{Z} \qquad \sin\varphi = -\frac{X_C}{Z}
```

(Számításnál elég a szög **nagyságát** venni, az előjelet a kapcsolás jellege adja: kapacitív, az áram siet.)

> A soros RC és RL kapcsolás **hasonló**, csak a reaktancia $X_C$ (a frekvenciával csökken), és a fázisszög előjele ellentétes.

### Határfrekvencia

Ahol $R = X_C$, ott a határfrekvencia:

```formula
R = \frac{1}{2\pi f_h C} \qquad f_h = \frac{1}{2\pi R C} = \frac{1}{2\pi\tau}
```

A határfrekvencián $|\varphi| = 45°$ és $Z = \sqrt{2} \cdot R$.

*Kiegészítés.* Itt $\tau = R \cdot C$ az RC időállandó (lásd a kondenzátor töltésénél). Az $f_h$ és $\tau$ szorosan összefügg.

### Az impedancia változása a frekvenciával

| Frekvencia | $X_C$ | Viselkedés |
|---|---|---|
| kicsi ($f \ll f_h$) | nagy | $Z \approx X_C$, $\varphi \to -90°$ (inkább kondenzátor) |
| $f = f_h$ | $= R$ | $\varphi = -45°$, $Z = R\sqrt{2}$ |
| nagy ($f \gg f_h$) | kicsi | $Z \approx R$, $\varphi \to 0°$ (a kondenzátor rövidzár) |

> **Tanulság:** kis frekvencián az impedancia csaknem azonos a kapacitás reaktanciájával, a fázisszög közel $-90°$. Nagy frekvencián a kondenzátor majdnem rövidzár, ezért $Z \approx R$ és $\varphi \approx 0°$.

```example
Példa: $R = 1$ kΩ, $C = 10$ nF. Mekkora $Z$ és $\varphi$ 1 kHz-en, 10 kHz-en és 100 kHz-en?
$X_C$: 15,92 kΩ, 1,592 kΩ, 159,2 Ω
$Z = \sqrt{R^2 + X_C^2}$: 15,95 kΩ, 1,880 kΩ, 1,013 kΩ
$\cos\varphi = R/Z$: $\varphi = 86{,}4°$, $57{,}9°$, $9{,}04°$ (a kondenzátoros, tehát negatív fázisszög)
$f_h = 1/(2\pi \cdot 1000 \cdot 10^{-8}) = 15{,}92$ kHz
```

A diákon a 100 kHz-es fázisszög hibásan szerepel (24,6°, majd a javítás 8,06°). A pontos érték: $\operatorname{tg}\varphi = X_C/R = 0{,}1592 \Rightarrow \varphi = 9{,}04°$. Szintén a 10 kHz-es impedancia 1,88 kΩ (nem 1,87).

```example
Példa (feszültségek): $R = 1$ kΩ, $C = 1$ µF, $f = 50$ Hz, $U = 230$ V (soros).
$X_C = 3183$ Ω, $Z = \sqrt{1000^2 + 3183^2} = 3336$ Ω
$I = 230/3336 = 68{,}9$ mA, $U_R = 68{,}9$ V, $U_C = 219$ V
Ellenőrzés: $\sqrt{68{,}9^2 + 219^2} = 230$ V ✓
```

## Párhuzamos R-C kapcsolás

Párhuzamos kapcsolásban a **feszültség közös**. Az ellenálláson az áram fázisban van a feszültséggel, a kondenzátoron **90°-ot siet**. Az eredő áram vektoros összeg:

```formula
I = \sqrt{I_R^2 + I_C^2} \qquad I_R = \frac{U}{R} \qquad I_C = \frac{U}{X_C}
```

```formula
Z = \frac{1}{\sqrt{\dfrac{1}{R^2} + \dfrac{1}{X_C^2}}} = \frac{R \cdot X_C}{\sqrt{R^2 + X_C^2}} \qquad \operatorname{tg}\varphi = \frac{I_C}{I_R} = \frac{R}{X_C}
```

Az eredő áram a feszültséghez képest **siet** (a fázisszög negatív). A határfrekvencia ugyanaz: $f_h = 1/(2\pi R C)$.

> **Viselkedés:** kis frekvencián ellenállásként ($Z \approx R$, $\varphi \approx 0°$), nagy frekvencián kondenzátorként (rövidzárként, $Z \to 0$, $\varphi \to -90°$) viselkedik. Ez a **soros** kapcsolás ellentéte.

```example
Példa: $R = 1$ kΩ, $C = 1$ µF, $f = 50$ Hz, $U = 230$ V.
$X_C = 3183$ Ω
$I_R = 0{,}23$ A, $I_C = 230/3183 = 0{,}0723$ A
$I = \sqrt{0{,}23^2 + 0{,}0723^2} = 0{,}2411$ A
$Z = 230/0{,}2411 = 954$ Ω, $\varphi = \operatorname{arctg}(R/X_C) = 17{,}44°$ (az áram siet)
```

```example
Példa: $f = f_h$, ahol $R = X_C = 1$ kΩ.
$Z = R \cdot X_C / \sqrt{R^2 + X_C^2} = 1000 \cdot 1000 / 1414 = 707$ Ω, $\varphi = -45°$.
```

## A kondenzátor valós viselkedése

A gyakorlati kondenzátorok vesztesége **sokkal kisebb**, mint egy tekercsé, ezért a kondenzátor **majdnem ideális** alkatrész. A veszteséget a szivárgás (párhuzamos $R_{sz}$) és a polarizációs veszteség okozza. A veszteséges kondenzátor tehát párhuzamos RC kapcsolással helyettesíthető.

## RC tagok alkalmazása

*Kiegészítés (tankönyv).* A soros RC tag a **frekvenciafüggő feszültségosztók** alapja. Ha a kimenetet a kondenzátoron vesszük le, **aluláteresztő szűrő** (a nagy frekvenciákat levágja). Ha az ellenálláson, **felüláteresztő szűrő** (a lassú változásokat, így az egyenfeszültséget levágja). A **határfrekvencián** a kimenet $1/\sqrt{2} \approx 0{,}707$-szerese a bemenetnek.

```example
Példa: aluláteresztő szűrő, $R = 1$ kΩ, $C = 10$ nF. $f_h = 15{,}92$ kHz.
Az $f_h$-nál a kimeneti feszültség a bemenet $0{,}707$-szerese. 1 kHz-en $X_C = 15{,}9$ kΩ, ezért $U_C/U \approx 15{,}92/15{,}95 = 99{,}8\ \%$: átengedi. 100 kHz-en $X_C = 159$ Ω, $U_C/U \approx 0{,}159/1{,}013 = 15{,}7\ \%$: lecsillapítja.
```

## Összefoglalás

- **Soros RC:** $Z = \sqrt{R^2 + X_C^2}$, $U = \sqrt{U_R^2 + U_C^2}$, az áram **siet** a feszültséghez képest.
- **Párhuzamos RC:** $I = \sqrt{I_R^2 + I_C^2}$, $Z = R X_C / \sqrt{R^2 + X_C^2}$.
- Határfrekvencia: $f_h = 1/(2\pi R C)$, ott $R = X_C$ és $|\varphi| = 45°$.
- Kis frekvencián a soros RC kondenzátoros ($\varphi \to -90°$), nagy frekvencián ohmos ($\varphi \to 0°$).
