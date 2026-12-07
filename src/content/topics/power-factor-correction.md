## Miért kell fázisjavítás?

A gyakorlatban a fogyasztóknak az ohmos ellenállás mellett általában **induktivitásuk** (vagy kapacitásuk) is van, vagyis **impedanciaként** viselkednek. Gyakoribb az **induktív** jellegű fogyasztó: minden **villanymotor** ilyen, mert a tekercse jelentős induktivitású.

A reaktáns elem miatt a fogyasztó **árama nagyobb** a hatásos teljesítményhez tartozó értéknél: $I = \dfrac{P}{U \cdot \cos\varphi}$. A fogyasztónál elhasznált energia nem több, a nagyobb áram viszont az energiát szállító vezetékek ellenállásán **nagyobb hőveszteséget** okoz ($P_v = I^2 \cdot R_v$). Ez a veszteség nagyrészt a fogyasztásmérő előtti hálózaton keletkezik, a fogyasztásmérő nem méri, ezért az **energiaszolgáltatónál** okoz kárt, aki nagyobb keresztmetszetű vezetékkel csökkentheti, de az is többletköltség.

> A veszteség annál nagyobb, minél nagyobb a fáziseltérés, azaz **minél kisebb a $\cos\varphi$**. A szolgáltatónak az az érdeke, hogy a teljesítménytényező a lehető legnagyobb (lehetőleg 1) legyen.

A $\cos\varphi$ növelésének technikai megoldása a **fázisjavítás** vagy **fáziskompenzálás**.

```example
Példa (kiegészítés): 5 kW hatásos teljesítmény 230 V-on.
$\cos\varphi = 1$: $I = 5000/230 = 21{,}7$ A
$\cos\varphi = 0{,}8$: $I = 27{,}2$ A (veszteség $1/0{,}8^2 = 1{,}56$-szoros)
$\cos\varphi = 0{,}7$: $I = 31{,}1$ A (a vezetékveszteség **2,04-szeres**)
```

## A kompenzálás elve

**Az induktivitás hatását kondenzátorral**, a kapacitás hatását induktivitással lehet kompenzálni. Az induktív fogyasztóval **párhuzamosan** kapcsolt **kompenzáló kondenzátor** a meddő energiát helyben „kölcsönzi" a tekercsnek, így a hálózatból kevesebb meddő áram folyik.

- Az induktív fogyasztó meddő árama a feszültséghez képest **késik**, a kondenzátoré **siet**: ellentétes irányúak, így **kioltják egymást**.
- A **hatásos teljesítmény ($P$) nem változik**, a fogyasztó felvett hatásos energiája ugyanannyi.
- A meddő teljesítmény csökken, így az **áram** és a **látszólagos teljesítmény** is csökken.

Vegyük észre, hogy a kiegészítéssel az áramkör **veszteséges párhuzamos rezgőkörré** alakul, amelynek veszteségi ellenállását a fogyasztó ohmos ellenállása adja (lásd *RLC körök és rezonancia*).

### A kondenzátor kiszámítása

*Kiegészítés (tankönyv).* Ha a hatásos teljesítmény $P$, és a $\cos\varphi_1$-ről $\cos\varphi_2$-re javítunk, a kondenzátor által kompenzálandó meddő teljesítmény a két meddő különbsége:

```formula
Q_C = P \cdot (\operatorname{tg}\varphi_1 - \operatorname{tg}\varphi_2)
```

A kondenzátor kapacitása ebből ($Q_C = U^2 / X_C = U^2 \cdot \omega C$):

```formula
C = \frac{Q_C}{\omega \cdot U^2} = \frac{P \cdot (\operatorname{tg}\varphi_1 - \operatorname{tg}\varphi_2)}{2\pi f \cdot U^2}
```

Ha $\cos\varphi_2 = 1$ a cél, akkor $\operatorname{tg}\varphi_2 = 0$, és $Q_C = Q$ (a teljes meddőt kompenzáljuk).

```example
Példa (tankönyv): egy motor $U = 230$ V, $f = 50$ Hz, $I = 4{,}8$ A, $\cos\varphi = 0{,}62$. Mekkora kondenzátor viszi $\cos\varphi = 1$-re?
$S = 230 \cdot 4{,}8 = 1104$ VA, $P = 1104 \cdot 0{,}62 = 684{,}5$ W
$Q = \sqrt{S^2 - P^2} = 866{,}2$ VAr
$C = Q / (\omega U^2) = 866{,}2 / (314{,}16 \cdot 230^2) = 52{,}1$ µF
A javítás után az áram: $I = P/U = 684{,}5/230 = 2{,}98$ A (4,8 A-ről).
```

A tankönyv 52,21 µF-ot ad, ami a közbenső értékek kerekítéséből ered. A pontos érték 52,12 µF.

```example
Példa: 5 kW hatásos teljesítményű, $\cos\varphi_1 = 0{,}7$ fogyasztó, cél $\cos\varphi_2 = 0{,}95$, 230 V / 50 Hz.
$\operatorname{tg}\varphi_1 = 1{,}020$, $\operatorname{tg}\varphi_2 = 0{,}3287$
$Q_C = 5000 \cdot (1{,}020 - 0{,}3287) = 3458$ VAr
$C = 3458 / (314{,}16 \cdot 230^2) = 208$ µF
Az áram: $I = 5000/(230 \cdot 0{,}95) = 22{,}9$ A (31,1 A helyett).
```

```example
Példa: ugyanez a fogyasztó csak $\cos\varphi_2 = 0{,}8$-ra: $C = 5000 \cdot (1{,}020 - 0{,}75)/(314{,}16 \cdot 230^2) = 81$ µF.
```

> **Túlkompenzálás:** ha a kondenzátor nagyobb a szükségesnél, a fogyasztó **kapacitív** jellegű lesz ($\cos\varphi$ ismét csökken). A cél a $\cos\varphi \approx 0{,}95 \ldots 1$.

## Gyakorlati megvalósítás

- **Központi kompenzálás:** sok villanymotort használó üzemekben a fáziseltérést egy **központi kondenzátortelep** egyenlíti ki az elosztó rendszer központi részén.
- **Helyi (egyedi) kompenzálás:** a fogyasztó mellett (például motoroknál, **fénycsövek** és **higanygőzlámpák** fojtótekercse mellett). A fénycsövekben a gázkisülésű cső begyújtás után hatalmas áramot venne fel, ezt **fojtótekerccsel** korlátozzák (nem okoz hőveszteséget), de így fáziseltérés keletkezik, amit a világítási rendszerre kapcsolt **kondenzátorral** szüntetnek meg.
- Az energiaszolgáltatók az ipari fogyasztóknál a **meddő energia** fogyasztását is mérik és díjazzák, ezért gazdaságilag is megéri a $\cos\varphi \geq 0{,}9$ ($\approx 0{,}95$) tartása.

> **Csak olyan kondenzátor használható, amely váltakozó feszültségen is üzemeltethető!** (Fázisjavító kondenzátor, motorindító kondenzátor.) Az elektrolit kondenzátor erre nem alkalmas.

A kompenzálást általában **nem lehet pontosan** elvégezni, mert a fogyasztó fázisszöge **nem állandó**. Egy villanymotornál például függ a terhelés mértékétől. Ennek ellenére a $\cos\varphi \approx 0{,}8$ körüli értéket illik betartani. Változó terhelésnél **automatikus (szabályozott) kondenzátortelepet** használnak.

*Kiegészítés (biztonság).* A fázisjavító kondenzátor a lekapcsolt készüléken is **feltöltve maradhat**. Ezért **kisütő ellenállás** van beépítve, és a munka előtt a **feszültségmentesítés** részeként meg kell győződni a kisüléséről (lásd a *Feszültségmentesítés* leckét és az RC időállandót).

## Összefoglalás

- Az induktív fogyasztó kis $\cos\varphi$-je **nagyobb áramot** és **nagyobb vezetékveszteséget** okoz.
- Fázisjavítás: az induktív fogyasztóval **párhuzamosan kötött kondenzátor**. A $P$ nem változik, a $Q$, $S$ és $I$ csökken.
- $C = \dfrac{P \cdot (\operatorname{tg}\varphi_1 - \operatorname{tg}\varphi_2)}{2\pi f \cdot U^2}$.
- Csak **váltakozó feszültségre készült** kondenzátor használható; a cél $\cos\varphi \approx 0{,}95 \ldots 1$ (legalább 0,8–0,9).
