## Szögfüggvények (ismétlés)

Az RLC számításokhoz **derékszögű háromszögekkel** dolgozunk. Az $\alpha$ szögű háromszögben, $c$ átfogóval, $a$ a szöggel szemközti, $b$ a szög melletti befogó:

| Függvény | Képlet | Jelentés |
|---|---|---|
| $\sin\alpha$ | $a/c$ | szemközti befogó / átfogó |
| $\cos\alpha$ | $b/c$ | melletti befogó / átfogó |
| $\operatorname{tg}\alpha$ | $a/b$ | szemközti befogó / melletti befogó |
| $\operatorname{ctg}\alpha$ | $b/a$ | melletti befogó / szemközti befogó |

A szöget a **fordított függvénnyel** (számológépen $\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$) kapjuk meg. A háromszög szögeinek összege 180°.

```example
Példa: egy derékszögű háromszög átfogója 14 cm, egyik szöge 40°.
Szemközti befogó: $x = 14 \cdot \sin 40° \approx 9$ cm
Melletti befogó: $y = 14 \cdot \cos 40° \approx 10{,}7$ cm
Ellenőrzés: a másik szög $\operatorname{tg}\beta = y/x$, $\beta \approx 50°$ (kerekítés miatt $49{,}93°$).
```

> **Ellenőrzés számológépen:** a szögmérő módja legyen **fok (DEG)**, ne radián!

## Soros R-L kapcsolás

Soros kapcsolásnál az elemeken **azonos áram** folyik, ezért a vektordiagramot az árammal kezdjük:

- $R$-en a feszültség **fázisban** van az árammal ($U_R$ az $I$ irányába mutat),
- $L$-en a feszültség **90°-ot siet** az áramhoz képest ($U_L$ merőleges),
- a kettő eredője a generátorfeszültség: **derékszögű háromszög** (Pitagorasz).

```formula
U = \sqrt{U_R^2 + U_L^2}
```

Ha a feszültségháromszög minden oldalát $I$-vel osztjuk, **impedanciaháromszöget** kapunk: $R$ és $X_L$ a befogó, $Z$ az átfogó.

```formula
Z = \sqrt{R^2 + X_L^2}
```

> **Fontos:** az $R$ és $X_L$ **nem adható össze** számtanilag, mert 90°-ban állnak egymáshoz. $Z < R + X_L$. $Z$ mindig nagyobb, mint $R$ és mint $X_L$.

### Fázisszög

Az áram a feszültséghez képest **késik** (a fázisszög pozitív), de $\varphi < 90°$:

```formula
\operatorname{tg}\varphi = \frac{X_L}{R} = \frac{U_L}{U_R} \qquad \sin\varphi = \frac{X_L}{Z} \qquad \cos\varphi = \frac{R}{Z}
```

A három közül tetszőleges használható. $\varphi$ és $\cos\varphi$ az **energetikában** (teljesítménytényező) fontos lesz.

```example
Példa: $R = 100$ Ω, $L = 100$ mH, $f = 1$ kHz.
$X_L = 2\pi \cdot 1000 \cdot 0{,}1 = 628$ Ω
$Z = \sqrt{100^2 + 628^2} = 635{,}9$ Ω
$\operatorname{tg}\varphi = 628/100 = 6{,}28 \Rightarrow \varphi = 80{,}95°$
```

```example
Példa: $R = 100$ Ω, $L = 320$ mH, $f = 50$ Hz, $U = 230$ V.
$X_L = 100{,}5$ Ω, $Z = 141{,}77$ Ω, $\varphi = 45{,}14°$
Áram: $I = U/Z = 230/141{,}77 = 1{,}622$ A
$U_R = R \cdot I = 162{,}2$ V, $U_L = X_L \cdot I = 163$ V
Ellenőrzés: $\sqrt{162{,}2^2 + 163^2} = 229{,}9$ V $\approx 230$ V ✓
```

Az **ellenőrzés** fontos: a részfeszültségek számtani összege (325 V) nem a tápfeszültség, de a Pitagorasz-összegük igen.

```example
Példa (kerek számokkal): $R = 30$ Ω, $X_L = 40$ Ω, $U = 100$ V.
$Z = \sqrt{30^2 + 40^2} = 50$ Ω, $I = 100/50 = 2$ A
$U_R = 60$ V, $U_L = 80$ V, $\varphi = \operatorname{arctg}(40/30) = 53{,}13°$
```

### Határfrekvencia

Minden $R$-$X$ kapcsolásnál van olyan frekvencia, ahol a reaktancia **egyenlő az ellenállással** ($R = X$). Ez a **határfrekvencia**, jele $f_h$. Soros RL esetén $R = 2\pi f_h L$:

```formula
f_h = \frac{R}{2\pi L}
```

A határfrekvencián a háromszög egyenlő szárú, ezért:

- $\varphi = 45°$,
- $Z = \sqrt{2} \cdot R \approx 1{,}414 \cdot R$.

Alatta az ellenállás dominál ($\varphi \to 0°$, $Z \to R$), felette a tekercs ($\varphi \to 90°$, $Z \approx X_L$).

```example
Példa: $R = 100$ Ω, $L = 100$ mH. $f_h = 100/(2\pi \cdot 0{,}1) = 159{,}15$ Hz.
Ezen a frekvencián $X_L = 100$ Ω, $Z = 141{,}4$ Ω, $\varphi = 45°$.
```

## Párhuzamos R-L kapcsolás

Párhuzamos kapcsolásnál a **feszültség közös**. Az áramok:

- $I_R$ az ellenálláson, **fázisban** a feszültséggel,
- $I_L$ a tekercsen, a feszültséghez képest **90°-ot késik**,
- az eredő (főági) áram a kettő **vektoriális összege**.

```formula
I = \sqrt{I_R^2 + I_L^2} \qquad I_R = \frac{U}{R} \qquad I_L = \frac{U}{X_L}
```

Az eredő impedancia a reciprok értékek **vektoriális** összegéből adódik (az impedanciaháromszög itt admittanciaháromszög: $G$, $B_L$, $Y$):

```formula
Z = \frac{1}{\sqrt{\dfrac{1}{R^2} + \dfrac{1}{X_L^2}}} = \frac{R \cdot X_L}{\sqrt{R^2 + X_L^2}}
```

A fázisszög: az eredő áram a feszültséghez képest **késik**, és

```formula
\operatorname{tg}\varphi = \frac{I_L}{I_R} = \frac{R}{X_L}
```

> **Ellentét a soros kapcsolással:** párhuzamos RL-nél az eredő impedancia **mindig kisebb**, mint a kisebbik tag.

*Kiegészítés (tankönyv, számpéldák).*

```example
Példa 1: $R = X_L = 100$ Ω, $U = 230$ V.
$I_R = 2{,}3$ A, $I_L = 2{,}3$ A, $I = \sqrt{2{,}3^2 + 2{,}3^2} = 3{,}253$ A
$Z = 230/3{,}253 = 70{,}71$ Ω, $\varphi = 45°$ (az áram késik)
```

```example
Példa 2: $R = 300$ Ω, $X_L = 400$ Ω.
$Z = \dfrac{300 \cdot 400}{\sqrt{300^2 + 400^2}} = \dfrac{120\,000}{500} = 240$ Ω
$\operatorname{tg}\varphi = 300/400 = 0{,}75 \Rightarrow \varphi = 36{,}87°$
```

## Valódi tekercs helyettesítő képe

Minden valódi tekercs **R-L kapcsolásnak** felel meg: az induktivitás mellett ohmos ellenállása is van, ezért **veszteséges**. A veszteség forrásai:

- a huzal **ohmos ellenállása**,
- a **szkinhatás** (nagyobb frekvencián az áram a huzal felszínére szorul, ez növeli az ellenállást),
- a vasmag **örvényáramú vesztesége**,
- a vasmag **hiszterézis vesztesége**.

Az elsőn kívül mindegyik frekvenciafüggő, ezért a valódi tekercs ellenállása is függ a frekvenciától. A helyettesítő kép lehet **soros** (kis $r$ az $L$-lel sorban) vagy **párhuzamos** ($R$ az $L$-lel párhuzamosan).

### Tekercs mérése

Egy tekercs paramétereit **egyenfeszültségű és váltakozó feszültségű mérésből** határozhatjuk meg. Egyenfeszültségen $f = 0$, ezért $X_L = 0$, csak az $R$ számít.

```example
Példa: egy tekercsen 12 V egyenfeszültségnél 60 mA, 12 V / 50 Hz váltakozó feszültségnél 15 mA áram folyik.
Ohmos ellenállás (DC): $R = 12 / 0{,}06 = 200$ Ω
Impedancia (50 Hz): $Z = 12 / 0{,}015 = 800$ Ω
Reaktancia: $X_L = \sqrt{Z^2 - R^2} = \sqrt{800^2 - 200^2} = 774{,}6$ Ω
Induktivitás: $L = X_L / (2\pi f) = 774{,}6 / 314{,}16 = 2{,}466$ H
Fázisszög: $\cos\varphi = R/Z = 0{,}25 \Rightarrow \varphi = 75{,}52°$
```

A diák a fázisszöget 75,46°-nak adják, mert $\sin\varphi$-t kerekítve használták. A pontos érték $75{,}52°$.

*Kiegészítés.* Az **elektromágneses relé** vagy **mágneskapcsoló** tekercse ilyen R-L elem: egyenfeszültségű „hideg" ellenállásmérés és váltakozó áramú áram mérése alapján állapítható meg az induktivitás.

## Összefoglalás

- **Soros RL:** $Z = \sqrt{R^2 + X_L^2}$, $U = \sqrt{U_R^2 + U_L^2}$, az áram a feszültséghez képest **késik**, $\operatorname{tg}\varphi = X_L/R$.
- **Párhuzamos RL:** $I = \sqrt{I_R^2 + I_L^2}$, $Z = R X_L / \sqrt{R^2 + X_L^2}$, $\operatorname{tg}\varphi = R/X_L$.
- A határfrekvencián $R = X_L$, $\varphi = 45°$.
- A valódi tekercs R-L kapcsolásként modellezhető.
