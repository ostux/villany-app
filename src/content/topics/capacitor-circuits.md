## Kondenzátorok párhuzamos kapcsolása

Párhuzamos kapcsolásnál a **feszültség azonos**, a **töltések összeadódnak**: $Q = Q_1 + Q_2 + Q_3$.

```formula
C_e = C_1 + C_2 + C_3
```

> A kondenzátorok párhuzamos kapcsolása **megnöveli** a kapacitást, ellentétben az ellenállásokkal. A kapacitások **összeadódnak**.

## Kondenzátorok soros kapcsolása

Sorba kötve a **töltés minden kondenzátoron azonos** ($Q_1 = Q_2 = Q_3 = Q$), a feszültségek összeadódnak: $U = U_1 + U_2 + U_3$. Úgy érdemes elképzelni, mint az áramerősséget soros áramkörben ($Q = I \cdot t$).

```formula
\frac{1}{C_e} = \frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3}
```

Két kondenzátornál használható a **replusz** (szorzat per összeg):

```formula
C_e = \frac{C_1 \cdot C_2}{C_1 + C_2}
```

> A soros eredő kapacitás **mindig kisebb**, mint a legkisebb tag. A kapcsolások szabálya tehát az ellenállásokéval **fordított**: a kondenzátorok párhuzamosan összeadódnak, sorosan repluszolódnak.

### Feszültségmegoszlás soros kondenzátorokon

*Kiegészítés (Gergely: Elektrotechnika tankönyv).* Mivel a töltés azonos, $U = Q/C$ miatt a feszültségek a kapacitással **fordítottan arányosak**:

```formula
\frac{U_1}{U_2} = \frac{C_2}{C_1}
```

**A kisebb kapacitású kondenzátorra jut a nagyobb feszültség.**

```example
Példa: $C_1 = 10$ µF és $C_2 = 40$ µF sorosan, $U = 100$ V.
$C_e = 10 \cdot 40 / 50 = 8$ µF, $Q = C_e \cdot U = 800$ µC
$U_1 = Q/C_1 = 80$ V, $U_2 = Q/C_2 = 20$ V (összeg: 100 V)
```

> **Gyakorlati következmény:** soros kapcsolásnál a névleges (megengedett) feszültséget mindegyik kondenzátornál külön ellenőrizni kell, mert a feszültség **nem egyenlően** oszlik meg. Pl. elektrolit kondenzátorok sorba kötésével csak akkor növelhető a megengedett feszültség, ha a megoszlást biztosítják.

## A kondenzátor energiája

A kondenzátor a töltésekkel **energiát tárol**. Annál több, minél nagyobb a kapacitás és a feltöltő feszültség:

```formula
W = \frac{C \cdot U^2}{2} \qquad [W] = \text{J}
```

```example
Példa 1: 200 V-tal feltöltünk egy 100 µF-os kondenzátort. $W = ?$
$W = 10^{-4} \cdot 200^2 / 2 = 10^{-4} \cdot 40\,000 / 2 = 2$ J
```

```example
Példa 2: Eredő kapacitás. $C_1 = 600$ pF párhuzamosan egy ággal, amely $C_2 = 0{,}024$ µF és a párhuzamos $C_3 \parallel C_4$ ($C_3 = 10$ nF, $C_4 = 2$ nF) soros kapcsolása.
1. $C_3 + C_4 = 12$ nF (párhuzamos)
2. $C_2 = 24$ nF-tal sorosan: $12 \cdot 24 / (12 + 24) = 8$ nF
3. $C_1 = 0{,}6$ nF párhuzamosan: $C_e = 8 + 0{,}6 = 8{,}6$ nF
```

## Kondenzátor egyenfeszültségen

Egyenáramú áramkörben a kondenzátor **szakadás** (végtelen nagy ellenállású): feltöltődik a rákapcsolt feszültségre, utána áram nem folyik.

### Töltés

Töltés közben a kondenzátor $R$ ellenálláson át kapcsolódik az $U_0$ generátorra (az $R$ akkor is jelen van, ha nem építjük be: a vezeték és a generátor belső ellenállása).

- A kondenzátor feszültsége **exponenciálisan** nő $0$-ról $U_0$ felé.
- Az áram a kezdeti $I_0 = U_0/R$ értékről **exponenciálisan csökken** nullára.
- Elvileg $t = \infty$ idő múlva ér véget; a gyakorlatban néhány időállandó után.

### Kisütés

Ha a kapcsolót visszaváltjuk, a feltöltött kondenzátor $U_0$ feszültségű generátorként viselkedik, és $R$-en át kisül.

- A feszültség és a töltés **exponenciálisan csökken** nullára.
- Az áram iránya a töltőáramhoz képest **ellentétes**, nagysága kezdetben $I_0 = U_0/R$.

### Az RC időállandó

*Kiegészítés (tankönyv).* A töltés és kisütés sebességét az **időállandó** határozza meg:

```formula
\tau = R \cdot C \qquad [\tau] = \Omega \cdot \text{F} = \text{s}
```

Töltéskor: $u_C(t) = U_0 \left(1 - e^{-t/\tau}\right)$, kisütéskor: $u_C(t) = U_0 \cdot e^{-t/\tau}$.

| Eltelt idő | Töltéskor $u_C$ | Kisütéskor $u_C$ |
|---|---|---|
| $\tau$ | 63 % $U_0$ | 37 % $U_0$ |
| $2\tau$ | 86 % $U_0$ | 14 % $U_0$ |
| $3\tau$ | 95 % $U_0$ | 5 % $U_0$ |
| $5\tau$ | 99,3 % $U_0$ | 0,7 % $U_0$ |

> **Ökölszabály:** $5\tau$ után a folyamat gyakorlatilag befejeződött.

```example
Példa: $R = 10$ kΩ, $C = 100$ µF.
$\tau = 10\,000 \cdot 0{,}0001 = 1$ s. Töltéskor 1 s után a feszültség 63 %-a, 5 s után gyakorlatilag 100 %-a a tápfeszültségnek.
```

> **Biztonság:** a kikapcsolt készülékben a nagy kapacitású kondenzátor **feltöltve maradhat** (lásd: *Feszültségmentesítés*). Ha pl. $C = 470$ µF és a kisütő ellenállás 100 kΩ, akkor $\tau = 47$ s, és $5\tau \approx 4$ perc. Ennyi ideig lehet még veszélyes feszültség a kondenzátoron.

## Összefoglalás

- A kondenzátor töltéstároló alkatrész; egyenáramú körben **szakadás**, feltöltődik a rákapcsolt feszültségre.
- Eredő kapacitás: **párhuzamosan összeadódik, sorosan repluszolódik**.
- A töltés és kisütés **exponenciális**, az időállandó $\tau = R \cdot C$.
- A névleges kapacitás a töltéstároló képességet jelenti, de a **legnagyobb megengedett feszültség** gyakran fontosabb.
- Egyes kondenzátoroknak **polaritásuk** van.
