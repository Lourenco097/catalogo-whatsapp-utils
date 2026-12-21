# catalogo-whatsapp-utils

Small MIT-licensed utilities to build WhatsApp catalog order links for Brazilian small businesses.

## Install

```bash
npm install catalogo-whatsapp-utils
```

## Usage

```js
import { buildCatalogOrderLink } from "catalogo-whatsapp-utils";

const link = buildCatalogOrderLink({
  phone: "61999990000",
  storeName: "Loja Exemplo",
  customerName: "Ana",
  items: [{ name: "Bolo de chocolate", quantity: 1, price: 70 }]
});
```

## Features

- Normalize Brazilian phone numbers for `wa.me` links
- Format prices in BRL
- Build a readable order message with items and estimated total
- No dependencies

## License

MIT
