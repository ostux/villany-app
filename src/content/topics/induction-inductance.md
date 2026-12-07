## Az indukciótörvény

Ha egy vezetőben vagy tekercsben a **fluxus megváltozik**, feszültség keletkezik (indukálódik) benne. Ez az **elektromágneses indukció**.

```formula
U_i = -\frac{\Delta \Phi}{\Delta t}
```

Az indukciótörvény két törvényt egyesít:

- **Faraday-törvény:** az indukált feszültség **nagysága** arányos a fluxusváltozás sebességével. Többmenetes tekercsnél a feszültség $N$-szer nagyobb.
- **Lenz-törvény:** az indukált feszültség **iránya** mindig olyan, hogy az általa létrehozott áram mágneses tere **gátolja az őt létrehozó folyamatot**.

> A fluxus akkor változik, ha a mágnes mozog, a vezető mozog, vagy a tekercs árama (így a tér) változik. **Egyenletes, változatlan tér nem indukál feszültséget.**

### Mozgási indukció

Ha mágneses térben **vezetőt mozgatunk**, feszültség indukálódik benne:

```formula
U_i = B \cdot l \cdot v
```

ahol $B$ az indukció, $l$ a térben lévő vezető hossza, $v$ a sebesség (merőleges elrendezésnél). Ez a **generátorok** működési elve.

```example
Példa: $B = 0{,}5$ T, a vezető hossza $l = 0{,}2$ m, sebessége $v = 10$ m/s.
$U_i = B \cdot l \cdot v = 0{,}5 \cdot 0{,}2 \cdot 10 = 1$ V
```

### Örvényáram

A **vasmagban** is indukálódik feszültség, ha benne a fluxus változik, és ez **örvényáramot** hajt. Az örvényáram **melegíti** a vasmagot (örvényáramú veszteség), ami például a transzformátoroknál probléma. Ugyanakkor kihasználható fordulatszám vagy sebesség érzékelésére (járművek, fogyasztásmérők).

*Kiegészítés (tankönyv).* Az örvényáramú veszteséget a vasmag **egymástól szigetelt lemezekből** (lemezelt vasmag) való felépítésével csökkentik.

## Önindukció és induktivitás

**Önindukció:** feszültség indukálódik abban a tekercsben is, amelyben a fluxusváltozást az **áramának megváltozása** okozza.

```formula
U_i = L \cdot \frac{\Delta I}{\Delta t}
```

Az $L$ a rendszertől függő állandó: az **önindukciós tényező**, köznapi nevén **induktivitás**. Mértékegysége:

```formula
[L] = \frac{\text{Vs}}{\text{A}} = \text{H (henry)}
```

> **1 H** induktivitású az a tekercs, amelyben 1 V feszültség indukálódik, ha az áram 1 s alatt 1 A-rel változik.

Az induktivitás az **ötödik áramköri elem** (ellenállás, kondenzátor, generátor, kapcsoló után). Megvalósító alkatrésze a **tekercs**. Jele: $L$.

```example
Példa: egy $L = 0{,}5$ H tekercsben az áram 0,01 s alatt 2 A-rel változik.
$U_i = L \cdot \Delta I / \Delta t = 0{,}5 \cdot 2 / 0{,}01 = 100$ V
```

### Az induktivitás számítása

```formula
L = \frac{N^2 \cdot \mu \cdot A}{l} = \frac{\mu_0 \cdot \mu_r \cdot N^2 \cdot A}{l}
```

| Jel | Jelentés |
|---|---|
| $N$ | menetszám |
| $A$ | a tekercs keresztmetszete (m²) |
| $l$ | a tekercs hossza (m) |
| $\mu_0$, $\mu_r$ | permeabilitás, relatív permeabilitás |

Az összefüggés **légrés nélküli** (zárt vasmagos) tekercsre vagy hosszú szolenoidra érvényes. Az $L$ értéke a tekercs kialakítására jellemző, **nem függ a benne folyó áram nagyságától** (légmagnál).

```example
Példa: $N = 20$, $l = 50$ mm, $A = 10$ cm², $\mu_r = 100$.
$L = \dfrac{4\pi \cdot 10^{-7} \cdot 100 \cdot 20^2 \cdot 10 \cdot 10^{-4}}{0{,}05} \approx 1{,}005$ mH
```

Az $L$-t a **menetszám négyzete**, a keresztmetszet és a vasmag $\mu_r$ értéke növeli. Nagy induktivitás tehát nagy menetszámú, vasmagos tekerccsel érhető el.

**Nagy és kis induktivitások** (azonos menetszámnál):

1. zárt lágyvas vagy ferrit gyűrűmag: a legnagyobb ($L_1$),
2. nyitott vas- vagy ferritrúd ($L_2$),
3. műanyag vagy levegőmag ($L_3$),
4. mag nélküli tekercs ($L_4$): $L_1 > L_2 > L_3 > L_4$.

> A vasmag permeabilitása függ a mágnesezettségtől, ezért vasmagos tekercsnél ügyelni kell arra, hogy az áram **sose mágnesezze telítésig** a magot.

## Csatolás

Két tekercs **csatolásban** van, ha az egyikből energia vihető át a másikba. A mértéke a **csatolási tényező** $k$ ($0 \ldots 1$):

- **Szoros csatolás** ($k \approx 1$): közös zárt vasmagon lévő tekercsek (pl. transzformátor).
- **Laza csatolás** ($k$ kicsi): egymás mellett, a térnek csak egy részén osztozó tekercsek.
- $k \approx 0$: egymásra merőleges vagy távoli tekercsek.

## Induktivitások kapcsolása

Egymásra hatás (csatolás) **nélkül** az induktivitások kapcsolása az **ellenállásokéval** egyezik meg:

```formula
\text{soros: } L = L_1 + L_2 + L_3 \qquad \text{párhuzamos: } \frac{1}{L} = \frac{1}{L_1} + \frac{1}{L_2} + \frac{1}{L_3}
```

Két tekercsnél a párhuzamos eredő replusszal: $L = \dfrac{L_1 \cdot L_2}{L_1 + L_2}$.

```example
Példa: $L_1 = 30$ mH és $L_2 = 60$ mH.
Sorosan: $30 + 60 = 90$ mH. Párhuzamosan: $30 \cdot 60 / 90 = 20$ mH.
```

> Összefoglalva a három passzív elem eredőjét: **az $R$ és $L$ soros kapcsolásban összeadódik, a $C$ párhuzamosan.**

## Az induktivitás energiája

*Kiegészítés (tankönyv).* A tekercs mágneses terében **energiát tárol**, a kondenzátor energiájának párjaként:

```formula
W = \frac{L \cdot I^2}{2} \qquad [W] = \text{J}
```

```example
Példa: $L = 1$ H tekercs, $I = 1{,}2$ A. $W = 1 \cdot 1{,}2^2 / 2 = 0{,}72$ J
```

## Induktivitás egyenáramú körben

### Bekapcsolás

Az **ideális** (ellenállás nélküli) induktivitásnál semmi nem korlátozza az áramot. A Lenz-törvény miatt azonban az áram bekapcsoláskor **nem ugrik**, hanem **lineárisan növekszik** (fűrész alakú áram, lásd a kapcsolóüzemű eszközöket).

### Valós induktivitás, időállandó

Minden tekercsnek van $R$ **ellenállása** (a huzal miatt), ezért az áram legfeljebb $I_0 = U_0/R$ lehet.

- Az áram **exponenciálisan** nő nulláról $I_0$ felé, csak $\infty$ idő múlva éri el.
- A tekercs feszültsége $U_0$-ról **exponenciálisan csökken** nullára.
- A viselkedés a kondenzátor és ellenállás áramköréhez hasonló.

```formula
\tau = \frac{L}{R} \qquad [\tau] = \frac{\text{H}}{\Omega} = \text{s}
```

$\tau$ idő után az áram eléri $I_0$ **63 %-át**, a tekercs feszültsége $U_0$ **37 %-ára** esik. Ökölszabály: $5\tau$ után az átmeneti folyamat gyakorlatilag véget ért.

```example
Példa: $L = 1$ H, $R = 10$ Ω, $U_0 = 12$ V.
$\tau = L/R = 0{,}1$ s, $I_0 = 12/10 = 1{,}2$ A. 0,1 s után az áram 63 %-a: $\approx 0{,}76$ A. 0,5 s után gyakorlatilag eléri az 1,2 A-t.
```

### Kikapcsolás: feszültséglökés

Kikapcsoláskor az áram a kapcsoló nyitásakor nagyon gyorsan nullára akarna csökkenni, de az induktivitás ezt **akadályozza**: $U_i = L \cdot \Delta I/\Delta t$ feszültség indukálódik, nagyon kis $\Delta t$ miatt **óriási** értékkel. Polaritása olyan, hogy az áramot tovább hajtja: a tekercs most **generátorként** viselkedik, és feszültsége a tápfeszültséghez **hozzáadódik** a kapcsolón.

> **Tanulság:** az induktivitáson kikapcsoláskor **óriási feszültséglökés** keletkezik, amely a kapcsolót (vagy az azt helyettesítő tranzisztort, tirisztort) **átütheti**, szikrát húz. Ezért az önindukciós feszültség nagyságát korlátozni kell.

```example
Példa: $L = 1$ H, $I = 1$ A, a kapcsoló 1 ms alatt szakítja meg az áramot.
$U_i = L \cdot \Delta I / \Delta t = 1 \cdot 1 / 0{,}001 = 1000$ V
```

*Kiegészítés (tankönyv).* A gyakorlatban a feszültséglökést **szabadonfutó (védő) diódával**, a tekerccsel párhuzamosan kötött ellenállással vagy RC-taggal korlátozzák (pl. relé, motor, mágneskapcsoló tekercse mellett).

## Összefoglalás

- Fluxusváltozás **feszültséget indukál**: $U_i = -\Delta\Phi/\Delta t$ (Faraday), az iránya gátolja az okot (Lenz).
- Mozgási indukció: $U_i = B \cdot l \cdot v$.
- Önindukció: $U_i = L \cdot \Delta I/\Delta t$, az induktivitás mértékegysége **henry** (H).
- $L = \mu_0 \mu_r N^2 A / l$.
- Az induktivitások kapcsolása az ellenállásokéval egyezik meg.
- Egyenáramú bekapcsolásnál az áram exponenciálisan nő, $\tau = L/R$. Kikapcsolásnál **feszültséglökés** keletkezik.
