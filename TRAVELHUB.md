# Travel hub

- Aplikacija za turisticku agenciju

---

## Podela po stranicama

- Ovo moze da se menja u zavisnosti od dogovora:

### Jovan

- Offers
- Login
- Verify

### Ilija

- Wishlist
- Profile
- Reset

### Petar

- Home
- Details
- Register

---

## Opsta pravila

- Sve komponente su dodate u App.tsx, kako ne bi doslo do problema pri merge-ovanju.
- Sto se tice components foldera, tu za svaku starnicu imamo folder u koji dodajete komponente za tu stranicu, a ako je nesto globalna komponenta, bice u global folderu (unutar components foldera).
- U types i models folderima pravimo type-ove i interface-e za projekat i uvozimo gde zatreba, neka svako kreira sta misli da mu treba.
- Svi dependeciji su dodati, ja mislim da nam nista drugo nije potrebno (ako zafali nesto recite mi da dodam):

---

### Dependecies (pored react-a):

- Tailwindcss
- react-icons
- react-hot-toast
- react-router-dom

---

### Objasnjenje za dependecy-je

#### Tailwindcss

- Framework za css - utility klase.
- Idite na njighov sajt: https://tailwindcss.com/
- Ctrl + k ---> ukucate nesto iz css-a i dobijete objasnjeno kako se to radi u tailwind-u

#### React Icons

- Biblioteka za react ikonice
- Njihov sajt: https://react-icons.github.io/react-icons/
- Ukucate recima objasnjenje za neku ikonicu i dobijete izbornik sa dosta ikonica
- Kopirate import za tu ikonicu i koristi se kao react komponenta u projektu

#### React Hot Toast

- Ovo je biblioteka za obavestenja (notifikacije)
- Mountovana je, samo uzmete u svoju stranicu ili komponentu i dodate:

```
 import { toast } from "react-hot-toast";
```

- i pozovete ovako:

```
 toast("Some message...");
```

- to ce biti pop-up sa tom porukom.

#### React Router Dom

- Biblioteka za rutiranje u browseru.
- Postavljeno je sve
- U ostalim komponentama koristimo nesto od navedenog:

```
 import { Link, useNavigate, useParams } from "react-router-dom";
```

- Link se koristi sa "to" atributom (npr.):

```
 <Link to="/home">
   <button>Home</button>
 </Link>
```

- Ako vam zatreba vestacka navigacija, na primer kada se izvrsi neka funkcija, koristite:

```
 const navigate = useNavigate();

 ...

 navigate("/home");
```

- Sto se tice useParams, on se koristi u kombinaciji sa rutom za stranicu:

```
 <Route path="/details/:id" element={<Details />} />
```

- Onda u details fajlu:

```
 const { id } = useParams(); // ime ove promenljive (ovde je id) mora da se poklapa sa imenom u ruti

 // Sada mozemo da koristimo "id" od proizvoda da ga nadjemo u nizu i renderujemo njegove podatke, ovako:

 const targetElement = arangements.find((ar) => ar.id === id);

 ...
```

---

## Git

- Kada budem pushovao na github ovaj pocetni projekat, vas dvojica ga klonirate i svako odmah pravi svoju granu:

```
 git clone repo-url
```

- Sve sto radite, radite u svojoj grani, i bilo bi idealno da niko ne dira tudji kod, da ne bi doslo do konflikta pri merge-u.

- Sve komitujete na svoju granu i kada svako zavrsi odradicemo merge i to je to.

---
