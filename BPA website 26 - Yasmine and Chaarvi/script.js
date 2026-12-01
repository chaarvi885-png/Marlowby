/* CITY CONTENT: edited from the team’s supplied research.
   Business links are sources and independent discoveries, not partnerships.
   Edit a city's text or its businesses array below to update the website. */
const cities = [
  {
    "id": "new-york",
    "name": "New York City",
    "state": "New York",
    "code": "NYC",
    "x": 843,
    "y": 202,
    "description": "New York City, often called the Big Apple, brings together five boroughs: Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Its neighborhoods offer a lively mix of food, art, and everyday city life.",
    "culture": "From Broadway theater and hip-hop’s roots in the Bronx to independent shops in Brooklyn, New York’s cultural life reflects its many communities. New York-style pizza is another familiar part of the city’s food scene.",
    "product": "Chocolate bars, stationery, soaps, candles, and small accessories offer starting points for a New York-inspired collection.",
    "box": "Sample box ideas: a chocolate bar, paper goods, and a soap or candle, accompanied by city guide information and the gift for your plan.",
    "sources": [
      {
        "name": "NYC Tourism + Conventions",
        "url": "https://www.nyctourism.com/"
      },
      {
        "name": "NYC311: the five boroughs and their counties",
        "url": "https://portal.311.nyc.gov/article/?kanumber=KA-02877"
      }
    ],
    "businesses": [
      {
        "name": "Raaka Chocolate",
        "url": "https://www.raakachocolate.com/",
        "description": "A Brooklyn chocolate maker offering chocolate bars and other cacao-based treats.",
        "note": ""
      },
      {
        "name": "The WonderMart",
        "url": "https://www.thewondermart.shop/",
        "description": "A Brooklyn shop featuring gifts, accessories, and work by independent makers.",
        "note": ""
      },
      {
        "name": "Yoseka Stationery",
        "url": "https://yosekastationery.com/",
        "description": "A stationery shop carrying pens, notebooks, paper goods, and supplies from a range of makers.",
        "note": ""
      },
      {
        "name": "Lovewild Design",
        "url": "https://lovewilddesign.com/",
        "description": "A New York gift business with bath and body items, paper goods, and home accessories.",
        "note": ""
      },
      {
        "name": "Brooklyn Candle Studio",
        "url": "https://brooklyncandlestudio.com/",
        "description": "A candle and home-fragrance brand with a Brooklyn identity.",
        "note": ""
      }
    ]
  },
  {
    "id": "chicago",
    "name": "Chicago",
    "state": "Illinois",
    "code": "CHI",
    "x": 617,
    "y": 212,
    "description": "Chicago, known as the Windy City, sits along Lake Michigan in northeastern Illinois. Its architecture, deep-dish pizza, and music make it a distinctive place to explore.",
    "culture": "Chicago’s neighborhoods contribute different foods, artistic traditions, and stories to the city. Blues and jazz are important parts of its musical heritage, while Pilsen’s murals reflect the neighborhood’s strong Mexican cultural presence.",
    "product": "Neighborhood-inspired candles, postcards, artwork, Chicago-themed clothing, magnets, and chips provide inspiration for a city collection.",
    "box": "Sample box ideas: a neighborhood-inspired candle, a postcard or small print, and a bag of chips, with city guide information and the gift for your plan.",
    "sources": [
      {
        "name": "Choose Chicago",
        "url": "https://www.choosechicago.com/"
      },
      {
        "name": "USC Scalar: The Face of Mexican Chicago",
        "url": "https://scalar.usc.edu/works/latino-metropolis-a-brief-urban-cultural-history-of-us-latinos---1/the-face-of-the-mexican-chicago"
      }
    ],
    "businesses": [
      {
        "name": "Vicinity Candles",
        "url": "https://vicinitycandles.com/",
        "description": "Handmade candles inspired by Chicago-area neighborhoods.",
        "note": ""
      },
      {
        "name": "Neighborly",
        "url": "https://neighborlyshop.com/",
        "description": "A Chicago gift and home-goods shop featuring artwork, paper goods, and independent brands.",
        "note": ""
      },
      {
        "name": "Transit Tees",
        "url": "https://www.transittees.com/",
        "description": "Chicago-inspired clothing, accessories, magnets, and other city-themed gifts.",
        "note": ""
      },
      {
        "name": "Local Style Chips",
        "url": "https://localstylechips.com/",
        "description": "Potato chips with flavors inspired by Chicago’s food scene.",
        "note": ""
      }
    ]
  },
  {
    "id": "san-francisco",
    "name": "San Francisco",
    "state": "California",
    "code": "SFO",
    "x": 30,
    "y": 246,
    "description": "San Francisco combines busy city neighborhoods with views of the bay and nearby natural scenery. Landmarks such as the Golden Gate Bridge and Alcatraz Island help define its familiar skyline and waterfront.",
    "culture": "Immigrant communities, independent artists, and a culture of innovation shape San Francisco’s identity. Its neighborhoods bring together distinctive food, art, and small businesses alongside the wider Bay Area’s technology scene.",
    "product": "Artist-designed paper goods, fortune cookies, and coffee are possible sources of box inspiration. Fresh bread and restaurant meals are also worth exploring in person.",
    "box": "Sample box ideas: locally designed stickers or postcards, fortune cookies, and coffee, with city guide information and the gift for your plan. Fresh bakery and restaurant items are in-person discoveries rather than promised shipped contents.",
    "sources": [
      {
        "name": "San Francisco Travel",
        "url": "https://www.sftravel.com/"
      },
      {
        "name": "Britannica: California history (regional background)",
        "url": "https://www.britannica.com/place/California-state/History"
      }
    ],
    "businesses": [
      {
        "name": "Locali Visitor Center",
        "url": "https://www.localfriends.co/",
        "description": "A North Beach visitor center and gift shop featuring work by local artists and makers.",
        "note": ""
      },
      {
        "name": "Golden Gate Fortune Cookie Factory",
        "url": "https://www.goldengatefortunecookies.com/",
        "description": "A San Francisco business that makes fortune cookies by hand.",
        "note": ""
      },
      {
        "name": "The Acme Bread Company",
        "url": "https://www.acmebread.com/",
        "description": "A Bay Area bakery with fresh breads and pastries.",
        "note": "An in-person bakery discovery; fresh bread is not confirmed box content."
      },
      {
        "name": "Thai Spice",
        "url": "https://www.thaispicesanfrancisco.com/",
        "description": "A Thai restaurant on Polk Street in San Francisco.",
        "note": "An in-person dining discovery, not a box supplier."
      }
    ]
  },
  {
    "id": "miami",
    "name": "Miami",
    "state": "Florida",
    "code": "MIA",
    "x": 797,
    "y": 549,
    "description": "Miami, often called the Magic City, is in southeastern Florida. Its neighborhoods, waterfront setting, and Latin American and Caribbean influences give visitors many ways to discover the city.",
    "culture": "Little Havana is closely associated with Cuban food, music, and community life, while Wynwood is known for street art. Nearby Miami Beach, a separate city, includes South Beach and its Art Deco architecture. Together, the area offers a rich mix of music, design, and food.",
    "product": "Coffee, candles, art publications, records, postcards, and stickers offer inspiration for a Miami-themed collection.",
    "box": "Sample box ideas: coffee, a candle, and a small art publication or postcard, with city guide information and the gift for your plan.",
    "sources": [
      {
        "name": "Greater Miami & Miami Beach visitor guide",
        "url": "https://www.miamiandbeaches.com/"
      }
    ],
    "businesses": [
      {
        "name": "Panther Coffee",
        "url": "https://panthercoffee.com/",
        "description": "A coffee business with Miami locations and packaged coffees.",
        "note": "The supplied coffee link has been corrected to the business homepage."
      },
      {
        "name": "Buena Vista Candle Company",
        "url": "https://buenavistacandles.com/",
        "description": "A candle company describing its products as handcrafted in its Miami studio.",
        "note": ""
      },
      {
        "name": "Sweat Records",
        "url": "https://www.sweatrecordsmiami.com/",
        "description": "A Miami record shop featuring vinyl, local music, and merchandise.",
        "note": ""
      },
      {
        "name": "Dale Zine Shop",
        "url": "https://dalezineshop.com/",
        "description": "A Miami shop offering art books, magazines, and independent publications.",
        "note": ""
      }
    ]
  },
  {
    "id": "washington",
    "name": "Washington, D.C.",
    "state": "District of Columbia",
    "code": "D.C.",
    "x": 802,
    "y": 252,
    "description": "Washington, D.C., the nation’s capital, is known for its government institutions, museums, monuments, and historic buildings. Beyond those landmarks, its neighborhoods offer everyday discoveries in food, art, and local business.",
    "culture": "History and public life are central to Washington, but they are only part of its story. Educational institutions, international communities, neighborhood shops, and green spaces contribute to the capital’s cultural life.",
    "product": "Accessories, records, books, and grain-inspired pantry items suggest ways to explore the capital. Fresh bread and deli foods are better presented as in-person discoveries.",
    "box": "Sample box ideas: a small accessory, a music-related item, and a pantry item, with city guide information and the gift for your plan. Fresh bread, meats, and restaurant foods are not confirmed shipped contents.",
    "sources": [
      {
        "name": "Destination DC",
        "url": "https://washington.org/"
      }
    ],
    "businesses": [
      {
        "name": "El West",
        "url": "https://www.locally.com/store/257841/el-west",
        "description": "A retailer listed in Washington’s Mount Pleasant neighborhood.",
        "note": "This link is a third-party directory listing; current stock and ownership should be confirmed directly."
      },
      {
        "name": "Smash! Records",
        "url": "https://www.smashrecords.com/",
        "description": "A Washington record shop with music and record-store updates.",
        "note": ""
      },
      {
        "name": "Stachowski’s Market",
        "url": "https://www.stachowskimarket.com/",
        "description": "A Georgetown butcher shop and deli offering sandwiches, sausages, and other foods.",
        "note": "An in-person food discovery, not a confirmed box supplier."
      },
      {
        "name": "Seylou Bakery & Mill",
        "url": "https://www.seylou.com/",
        "description": "A Washington bakery that mills whole grains on site for its breads and pastries.",
        "note": "An in-person bakery discovery; shipped contents are not confirmed."
      }
    ]
  },
  {
    "id": "santa-fe",
    "name": "Santa Fe",
    "state": "New Mexico",
    "code": "SFE",
    "x": 304,
    "y": 347,
    "description": "Santa Fe, New Mexico’s capital, is often called the City Different. Its distinctive architecture, food, and arts connect a long history with contemporary creativity.",
    "culture": "Native American and Hispanic traditions are important to Santa Fe’s cultural life. Galleries, Indigenous design, food businesses, and independent creative spaces offer different ways to explore the city respectfully.",
    "product": "Chocolate, books, small accessories, coffee, and art-inspired objects provide possible starting points for a Santa Fe collection.",
    "box": "Sample box ideas: chocolate, a small book or journal, and coffee, with city guide information and the gift for your plan. Clothing, jewelry, and crystals are additional inspiration, not confirmed items.",
    "sources": [
      {
        "name": "TOURISM Santa Fe",
        "url": "https://www.santafe.org/"
      }
    ],
    "businesses": [
      {
        "name": "Kakawa Chocolate House",
        "url": "https://kakawachocolates.com/",
        "description": "A Santa Fe chocolate business exploring historic drinking-chocolate traditions.",
        "note": ""
      },
      {
        "name": "The Ark Bookstore",
        "url": "https://www.arkbooks.com/pages/about-us",
        "description": "A bookstore and gift shop offering spiritual books, crystals, journals, and related goods.",
        "note": ""
      },
      {
        "name": "4KINSHIP",
        "url": "https://www.4kinship.com/",
        "description": "An Indigenous-owned fashion business featuring clothing, adornment, and creative community projects.",
        "note": ""
      },
      {
        "name": "Remix Audio Bar",
        "url": "https://www.rmxaudiobar.com/",
        "description": "A Santa Fe coffee and music space offering drinks and DJ learning experiences.",
        "note": "Coffee and music are city-guide discoveries; lessons are not physical box contents."
      }
    ]
  },
  {
    "id": "dallas",
    "name": "Dallas",
    "state": "Texas",
    "code": "DAL",
    "x": 466,
    "y": 421,
    "description": "Dallas, often called Big D, brings together Southern and Western influences with a contemporary urban culture. Arts, fashion, food, and entertainment give the city a wide range of experiences.",
    "culture": "Western wear and Texas traditions sit alongside galleries, independent shops, and a varied food scene. Exploring different neighborhoods reveals how those influences continue to evolve.",
    "product": "Western-inspired accessories, home goods, spices, olive oils, and vinegars offer inspiration for a Dallas collection. Handmade cheese is another local food discovery.",
    "box": "Sample box ideas: a spice blend, a pantry oil or vinegar, and a small accessory, with city guide information and the gift for your plan. Boots, large garments, and perishable cheeses are not promised box contents.",
    "sources": [
      {
        "name": "Visit Dallas",
        "url": "https://www.visitdallas.com/"
      }
    ],
    "businesses": [
      {
        "name": "Wild Bill’s Western Store",
        "url": "https://wildbillswestern.com/",
        "description": "A Dallas Western-wear shop offering hats, boots, belts, and related accessories.",
        "note": ""
      },
      {
        "name": "Mozzarella Company",
        "url": "https://www.mozzco.com/",
        "description": "A Dallas cheesemaker producing handmade cheeses since 1982.",
        "note": "A local food discovery; perishable shipping is not part of this demo."
      },
      {
        "name": "Beatnik Fine Goods",
        "url": "https://beatnikfinegoods.com/",
        "description": "A boutique with clothing, accessories, children’s items, and home goods.",
        "note": ""
      },
      {
        "name": "1890 Marketplace",
        "url": "https://eighteenninety.com/marketplace/",
        "description": "A specialty food business with a Dallas location offering spices, oils, vinegars, and pantry goods.",
        "note": ""
      }
    ]
  },
  {
    "id": "savannah",
    "name": "Savannah",
    "state": "Georgia",
    "code": "SAV",
    "x": 757,
    "y": 414,
    "description": "Savannah is a historic coastal Georgia city known for its architecture, tree-lined streets, and welcoming atmosphere. Its nickname, the Hostess City of the South, reflects that tradition of hospitality.",
    "culture": "Southern traditions, coastal history, and the arts shape Savannah’s identity. Its Lowcountry food traditions include seafood, shrimp and grits, and other regional dishes, while independent shops add their own creative character.",
    "product": "Honey, small jewelry pieces, home accessories, and bite-sized cookies offer inspiration for a Savannah collection.",
    "box": "Sample box ideas: honey, cookies, and a small home accessory, with city guide information and the gift for your plan. Jewelry and gemstones are additional ideas, not confirmed items.",
    "sources": [
      {
        "name": "Visit Savannah",
        "url": "https://visitsavannah.com/"
      }
    ],
    "businesses": [
      {
        "name": "Savannah Bee Company",
        "url": "https://savannahbee.com/",
        "description": "A honey-focused business offering honey, gifts, and body-care products.",
        "note": ""
      },
      {
        "name": "Metals and Paint",
        "url": "https://metalsandpaint.com/",
        "description": "A Savannah jewelry studio describing handmade silver, gold, and gemstone pieces.",
        "note": ""
      },
      {
        "name": "PW Short Mercantile",
        "url": "https://www.pwshort.com/",
        "description": "A Savannah shop featuring home, entertaining, and gift items.",
        "note": ""
      },
      {
        "name": "Byrd Cookie Company",
        "url": "https://byrdcookiecompany.com/",
        "description": "A Savannah cookie business known for bite-sized cookies and gift assortments.",
        "note": ""
      }
    ]
  },
  {
    "id": "charleston",
    "name": "Charleston",
    "state": "South Carolina",
    "code": "CHS",
    "x": 776,
    "y": 396,
    "description": "Charleston, South Carolina, brings together coastal scenery, historic architecture, and Southern food traditions. Its neighborhoods and independent businesses offer many ways to explore the city’s character.",
    "culture": "Gullah Geechee heritage is an important part of the Charleston area’s history and living culture. Food, craft, art, and coastal traditions provide starting points for learning more about the region and its communities.",
    "product": "Tea, spice blends, olive oils, vinegars, bath products, jewelry, and clothing provide inspiration for a Charleston collection.",
    "box": "Sample box ideas: tea, a spice blend or small pantry item, and a bar of soap, with city guide information and the gift for your plan.",
    "sources": [
      {
        "name": "Explore Charleston",
        "url": "https://www.charlestoncvb.com/"
      }
    ],
    "businesses": [
      {
        "name": "Oliver Pluff & Co.",
        "url": "https://oliverpluff.com/",
        "description": "A tea and beverage business drawing inspiration from early American traditions.",
        "note": ""
      },
      {
        "name": "Lowcountry Olive Oil",
        "url": "https://lowcountryoliveoil.com/",
        "description": "A specialty shop with Charleston-area locations offering olive oils, balsamic vinegars, and pantry goods.",
        "note": ""
      },
      {
        "name": "Old Whaling Company",
        "url": "https://oldwhalingcompany.com/",
        "description": "A Charleston bath and body business offering soaps, body-care items, and candles.",
        "note": ""
      },
      {
        "name": "The Tiny Tassel",
        "url": "https://thetinytassel.com/",
        "description": "A Charleston boutique with jewelry, clothing, and colorful accessories.",
        "note": ""
      }
    ]
  },
  {
    "id": "honolulu",
    "name": "Honolulu",
    "state": "Hawaii",
    "code": "HNL",
    "x": 275,
    "y": 528,
    "description": "Honolulu is on the island of Oʻahu in Hawaiʻi. Its ocean views, beaches, and city neighborhoods offer a blend of urban life and island scenery.",
    "culture": "Native Hawaiian, Asian, and other Pacific Islander communities contribute to Honolulu’s cultural life. Exploring the city is an opportunity to learn about local history and traditions while treating communities and natural places with care.",
    "product": "Coffee, taro chips, shortbread cookies, soaps, paper goods, and locally created artwork offer inspiration for an island-themed collection.",
    "box": "Sample box ideas: coffee, taro chips, and shortbread cookies, with city guide information and the gift for your plan. Regional bath products and paper goods are additional inspiration.",
    "sources": [
      {
        "name": "Go Hawaiʻi: Oʻahu",
        "url": "https://www.gohawaii.com/islands/oahu"
      }
    ],
    "businesses": [
      {
        "name": "Honolulu Coffee",
        "url": "https://www.honolulucoffee.com/",
        "description": "A coffee business offering Kona coffee and café experiences.",
        "note": ""
      },
      {
        "name": "Hawaiian Chip Company",
        "url": "https://hawaiianchipcompany.com/",
        "description": "A Honolulu business offering taro, sweet potato, and other chips.",
        "note": ""
      },
      {
        "name": "Island Soap & Candle Works",
        "url": "https://www.islandsoap.com/",
        "description": "A Hawaiʻi bath and body brand offering soaps, candles, and skin-care items.",
        "note": "Included as a regional Hawaiʻi discovery; not described as a Honolulu manufacturer."
      },
      {
        "name": "Honolulu Cookie Company",
        "url": "https://www.honolulucookie.com/",
        "description": "A Hawaiʻi shortbread-cookie company offering island-inspired flavors and gifts.",
        "note": ""
      }
    ]
  },
  {
    "id": "nashville",
    "name": "Nashville",
    "state": "Tennessee",
    "code": "BNA",
    "x": 643,
    "y": 337,
    "description": "Nashville, known as Music City, combines a deep musical heritage with Southern food, independent businesses, and a lively creative scene.",
    "culture": "Music is central to Nashville’s identity, but the city’s stories also unfold in neighborhood shops, art spaces, bookstores, and kitchens. Hot chicken is one of its recognizable local food traditions.",
    "product": "Hot sauce, books, popcorn, textiles, and small accessories offer inspiration for a Nashville collection.",
    "box": "Sample box ideas: hot sauce, popcorn, and a small book or textile item, with city guide information and the gift for your plan. Fresh hot chicken is an in-person dining discovery.",
    "sources": [
      {
        "name": "Nashville Convention & Visitors Corp",
        "url": "https://www.visitmusiccity.com/"
      }
    ],
    "businesses": [
      {
        "name": "400 Degrees Hot Chicken",
        "url": "https://www.400degreeshotchicken.com/home",
        "description": "A Nashville hot-chicken business.",
        "note": "An in-person food discovery; no sauce product or supply arrangement is confirmed."
      },
      {
        "name": "Poplar Point",
        "url": "https://poplarpointnashville.com/",
        "description": "A Nashville shop offering clothing, quilts, jewelry, books, and home goods.",
        "note": ""
      },
      {
        "name": "Taylor Street Art and Books",
        "url": "https://100tsab.com/about-us",
        "description": "A Nashville book and art shop bringing together books, artwork, and creative community.",
        "note": ""
      },
      {
        "name": "Icon Popcorn",
        "url": "https://iconpopcorn.com/",
        "description": "A Nashville popcorn business with sweet, savory, and city-inspired flavors.",
        "note": ""
      }
    ]
  },
  {
    "id": "asheville",
    "name": "Asheville",
    "state": "North Carolina",
    "code": "AVL",
    "x": 720,
    "y": 341,
    "description": "Asheville, sometimes called the Land of the Sky, is in North Carolina’s Blue Ridge Mountains, part of the Appalachian Mountains. The surrounding landscape is an important part of its identity.",
    "culture": "Mountain traditions, Southern influences, independent arts, and local food businesses shape Asheville’s cultural life. Its creative shops offer another way to discover the city alongside the mountain scenery.",
    "product": "Honey, printed kitchen towels, stationery, hot sauces, and chocolate offer inspiration for an Asheville collection.",
    "box": "Sample box ideas: honey, chocolate, and a hot sauce or printed kitchen towel, with city guide information and the gift for your plan.",
    "sources": [
      {
        "name": "Explore Asheville",
        "url": "https://www.exploreasheville.com/"
      }
    ],
    "businesses": [
      {
        "name": "The Bee Charmer (formerly Asheville Bee Charmer)",
        "url": "https://shopbeecharmer.com/",
        "description": "A honey-focused shop with honey, body-care products, and gifts.",
        "note": "The business website now uses the name The Bee Charmer."
      },
      {
        "name": "Moonlight Makers",
        "url": "https://moonlightmakers.com/",
        "description": "A gift business featuring printed apparel, kitchen towels, stationery, and other designs.",
        "note": ""
      },
      {
        "name": "French Broad Chocolate",
        "url": "https://frenchbroadchocolates.com/",
        "description": "An Asheville chocolate maker offering bean-to-bar chocolate and other chocolate treats.",
        "note": ""
      },
      {
        "name": "Firewalker Hot Sauce Company",
        "url": "https://firewalkerhotsauce.com/",
        "description": "An Asheville hot-sauce business offering a range of sauces.",
        "note": "Check individual product labels for ingredients, allergens, and dietary information."
      }
    ]
  }
];

// Select elements once so we can update them when visitors interact.
const cityList = document.querySelector('#city-list');
const cityChoice = document.querySelector('#city-choice');
const pins = document.querySelector('#map-pins');
let selectedCity = cities[0].id;

// Display the chosen city's content. textContent safely inserts plain text.
function showCity(id, moveFocus = false) {
  const city = cities.find(item => item.id === id);
  if (!city) return;
  selectedCity = id;
  document.querySelector('#city-state').textContent = city.state;
  document.querySelector('#city-name').textContent = city.name;
  document.querySelector('#city-description').textContent = city.description;
  document.querySelector('#city-culture').textContent = city.culture;
  document.querySelector('#city-product').textContent = city.product;
  document.querySelector('#city-box').textContent = city.box;

  // Use textContent and validated HTTPS links rather than inserting raw HTML.
  function sourceLink(name, url) {
    const link = document.createElement('a');
    const destination = new URL(url);
    if (destination.protocol !== 'https:') throw new Error('Use an HTTPS business or source URL.');
    link.href = destination.href;
    link.textContent = name;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${name} (opens in a new tab)`);
    return link;
  }
  const directory = document.querySelector('#business-link');
  directory.replaceChildren();
  city.businesses.forEach(business => {
    const item = document.createElement('li');
    item.append(sourceLink(business.name, business.url));
    const description = document.createElement('p');
    description.textContent = business.description;
    item.append(description);
    if (business.note) {
      const note = document.createElement('p');
      note.className = 'business-note';
      note.textContent = business.note;
      item.append(note);
    }
    directory.append(item);
  });
  const sources = document.querySelector('#city-sources');
  sources.replaceChildren();
  city.sources.forEach(source => {
    const item = document.createElement('li');
    item.append(sourceLink(source.name, source.url));
    sources.append(item);
  });
  document.querySelectorAll('[data-city]').forEach(control => {
    control.setAttribute('aria-pressed', String(control.dataset.city === id));
  });
  if (moveFocus) document.querySelector('#city-name').focus();
}

// Searchable city buttons provide the same choices as the map.
function renderCityList(query = '') {
  cityList.replaceChildren();
  const matches = cities.filter(city => `${city.name} ${city.state}`.toLowerCase().includes(query.toLowerCase().trim()));
  matches.forEach(city => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'city-button';
    button.dataset.city = city.id;
    button.textContent = `${city.name} · ${city.state}`;
    button.setAttribute('aria-pressed', String(city.id === selectedCity));
    button.addEventListener('click', () => showCity(city.id, true));
    cityList.append(button);
  });
  document.querySelector('#city-count').textContent = `${matches.length} of ${cities.length} cities`;
  if (!matches.length) {
    const message = document.createElement('p');
    message.textContent = 'No cities found. Try another city or state.';
    cityList.append(message);
  }
}

// Build accessible SVG map markers and the demo's city options.
const svgNamespace = 'http://www.w3.org/2000/svg';
cities.forEach(city => {
  const option = document.createElement('option');
  option.value = city.id;
  option.textContent = city.name;
  cityChoice.append(option);

  const pin = document.createElementNS(svgNamespace, 'g');
  pin.classList.add('map-pin');
  pin.dataset.city = city.id;
  pin.setAttribute('transform', `translate(${city.x} ${city.y})`);
  pin.setAttribute('role', 'button');
  pin.setAttribute('tabindex', '0');
  pin.setAttribute('aria-label', `Explore ${city.name}`);
  pin.setAttribute('aria-pressed', 'false');
  const hitArea = document.createElementNS(svgNamespace, 'circle');
  hitArea.classList.add('hit-area');
  hitArea.setAttribute('r', '22');
  const dot = document.createElementNS(svgNamespace, 'circle');
  dot.classList.add('dot');
  dot.setAttribute('r', '7');
  const label = document.createElementNS(svgNamespace, 'text');
  label.setAttribute('x', '12');
  label.setAttribute('y', city.id === 'savannah' ? '22' : '-12');
  label.setAttribute('aria-hidden', 'true');
  label.textContent = city.code;
  pin.append(hitArea, dot, label);
  pin.addEventListener('click', () => showCity(city.id, true));
  pin.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showCity(city.id, true);
    }
  });
  pins.append(pin);
});
document.querySelector('#city-search').addEventListener('input', event => renderCityList(event.target.value));
renderCityList();
showCity(selectedCity);

// MOBILE MENU: use the same navigation links at every screen size.
const menuButton = document.querySelector('#menu-button');
const navigation = document.querySelector('#navigation');
function closeMenu() { navigation.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = 'Menu'; }
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
  menuButton.textContent = open ? 'Close menu' : 'Menu';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
navigation.addEventListener('keydown', event => { if (event.key === 'Escape') { closeMenu(); menuButton.focus(); } });

// DEMO: only plan/city choices; no storage, payments, or network requests.
// Team-supplied demonstration plan information, also shown on the page.
const plans = {
  Discover: { price: 35, products: 3, gift: 'a small gift, such as a keychain or sticker' },
  Explore: { price: 50, products: 5, gift: 'a medium gift, such as a T-shirt, hat, or hoodie' },
  Experience: { price: 65, products: 8, gift: 'a premium gift, such as a hoodie and sweatpants set with sunglasses' },
};
const form = document.querySelector('#signup-form');
const result = document.querySelector('#demo-result');
document.querySelectorAll('[data-plan]').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('#plan-choice').value = link.dataset.plan;
    result.replaceChildren();
  });
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const city = cities.find(item => item.id === cityChoice.value);
  const planName = document.querySelector('#plan-choice').value;
  const plan = plans[planName];
  if (!city || !plan) return;
  result.replaceChildren();
  const title = document.createElement('strong');
  title.textContent = 'Your demo review';
  const choices = document.createElement('p');
  choices.textContent = `${planName} · $${plan.price} per month · ${plan.products} local products, city guide information, and ${plan.gift}. Curious about ${city.name}.`;
  const note = document.createElement('p');
  note.textContent = 'Demo complete. You have not subscribed or placed an order. No information was sent or saved.';
  result.append(title, choices, note);
});
form.addEventListener('change', () => result.replaceChildren());
form.addEventListener('reset', () => result.replaceChildren());
