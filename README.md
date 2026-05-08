## För- och efternamn
Hanna Geifalk

---

## Projektbeskrivning
Detta projekt är en CRUD-applikation byggd med React och Vite. Applikationen hämtar produktdata från ett externt API och låter användaren:

- Visa alla produkter
- Visa detaljer för en specifik produkt
- Skapa nya produkter
- Uppdatera produkter
- Ta bort produkter

Projektet använder React Router DOM för routing och Axios för API-anrop.

---

## API
Projektet använder följande API:

- DummyJSON API  
https://dummyjson.com/

---

## Instruktioner för att köra projektet

### 1. Klona repositoryt

```bash
git clone <repository-url>
```

### 2. Gå in i projektmappen

```bash
cd my-project
```

### 3. Installera dependencies

```bash
npm install
```

### 4. Starta utvecklingsservern

```bash
npm run dev
```

### 5. Öppna projektet i webbläsaren

```text
http://localhost:5173
```

---

## Implementerade features

### API & Axios
- Axios-instans i separat fil
- Separat API-fil för CRUD-funktioner
- Async/await och try/catch används

### CRUD
- Create product
- Read all products
- Read single product
- Update product
- Delete product

### Routing
- React Router DOM
- Dynamiska routes med useParams
- Navigation mellan sidor
- useNavigate används

### React
- useState
- useEffect
- Controlled forms
- Loading states
- Error handling
- Återanvändbara komponenter

---

## Kända buggar / begränsningar

- DummyJSON är ett mock-API och sparar inte data permanent.
- Skapade eller uppdaterade produkter försvinner vid omladdning av sidan.
- Update-requesten kan ibland returnera statuskod 404 från DummyJSON trots korrekt implementation.
- Ingen lagring via databas eller localStorage är implementerad.