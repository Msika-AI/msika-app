
"use client";

import { useState } from "react";

type Language = "en" | "ny";
type Mode = "buyer" | "seller";

const products = [
  { name: "Laptop", price: "K450,000", city: "Lilongwe", seller: "Demo Electronics" },
  { name: "Samsung Smartphone", price: "K350,000", city: "Blantyre", seller: "Demo Mobile Shop" },
  { name: "Office Chair", price: "K85,000", city: "Mzuzu", seller: "Demo Furniture" },
  { name: "School Shoes", price: "K35,000", city: "Zomba", seller: "Demo Shoe Store" },
  { name: "Laptop", price: "K420,000", city: "Blantyre", seller: "Tech World" },
{ name: "Laptop", price: "K470,000", city: "Mzuzu", seller: "Smart Solutions" },
{ name: "Samsung Smartphone", price: "K330,000", city: "Lilongwe", seller: "Mobile Centre" },
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [mode, setMode] = useState<Mode>("buyer");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [registered, setRegistered] = useState(false);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [results, setResults] = useState<typeof products>([]);
  const [searched, setSearched] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatMessages, setChatMessages] = useState<
  { role: "user" | "assistant"; text: string }[]
>([]);
  const t = {
    en: {
      tagline: "Find What You Need, Anywhere in Malawi.",
      welcome: "Welcome to Msika AI",
      description: "One account. Buy and sell across Malawi.",
      name: "Your full name",
      phone: "Phone number",
      register: "Create My Account",
      account: "My Account",
      buyer: "Buyer Mode",
      seller: "Seller Mode",
      switch: "Switch Mode",
      product: "What product are you looking for?",
      city: "Which city do you want to buy from?",
      search: "Search Products",
      results: "Search Results",
      noResults: "No matching products found.",
      sellerWelcome: "Welcome to your Seller Dashboard",
      sellerDescription: "Manage your shop and connect with customers.",
      products: "My Products",
      inquiries: "Customer Inquiries",
      orders: "My Orders",
      store: "My Store",
      accountDetails: "Account Details",
      logout: "Log out",
      cities: "Choose a city",
      language: "Language",
    },
    ny: {
      tagline: "Pezani Zomwe Mukufuna, Kulikonse ku Malawi.",
      welcome: "Takulandirani ku Msika AI",
      description: "Akaunti imodzi. Gulani ndi kugulitsa ku Malawi konse.",
      name: "Dzina lanu lonse",
      phone: "Nambala ya foni",
      register: "Pangani Akaunti Yanga",
      account: "Akaunti Yanga",
      buyer: "Gulani",
      seller: "Gulitsani",
      switch: "Sinthani Njira",
      product: "Mukufuna kugula chiyani?",
      city: "Mukufuna kugula mumzinda uti?",
      search: "Sakani Zogulitsa",
      results: "Zomwe Zapezeka",
      noResults: "Palibe zomwe zapezeka.",
      sellerWelcome: "Takulandirani ku Malo Anu Ogulitsira",
      sellerDescription: "Sinthani sitolo yanu ndipo lankhulani ndi makasitomala.",
      products: "Zogulitsa Zanga",
      inquiries: "Mafunso a Makasitomala",
      orders: "Maoda Anga",
      store: "Sitolo Yanga",
      accountDetails: "Zambiri za Akaunti",
      logout: "Tulukani",
      cities: "Sankhani mzinda",
      language: "Chilankhulo",
    },
  }[language];

  function handleAssistantMessage() {
  const question = chatInput.trim();

  if (!question) return;

  const query = question.toLowerCase();
const matchedProducts = products.filter((product) => {
 const productAliases: Record<string, string[]> = {
  "laptop": ["computer", "notebook"],
  "samsung smartphone": ["phone", "mobile", "cellphone"],
  "office chair": ["chair", "seat"],
  "school shoes": ["shoes", "footwear"],
};

const searchWords = [
  ...product.name.toLowerCase().split(" "),
  ...(productAliases[product.name.toLowerCase()] || []),
];

const matchesProduct = searchWords.some((word) =>
  query.includes(word)
);
  const matchesCity = query.includes(product.city.toLowerCase());

  const cityMentioned = ["Lilongwe", "Blantyre", "Mzuzu", "Zomba"].some(
  (city) => query.includes(city.toLowerCase())
);

return matchesProduct && (!cityMentioned || matchesCity);
});
 
  let response = "";

 if (matchedProducts.length > 0) {
  const sortedProducts = [...matchedProducts].sort((a, b) => {
    const priceA = Number(a.price.replace(/[^\d]/g, ""));
    const priceB = Number(b.price.replace(/[^\d]/g, ""));
    return priceA - priceB;
  });

  response =
    "Here are the available suppliers, arranged from cheapest to most expensive:\n\n" +
    sortedProducts
      .map(
        (product, index) =>
          `${index + 1}. ${product.name} - ${product.price}, ${product.city}. Seller: ${product.seller}.`
      )
      .join("\n\n") +
    `\n\nBest price: ${sortedProducts[0].seller} at ${sortedProducts[0].price}.`;
  } else {
    response =
      "I could not find an exact match in our demo catalogue. " +
      "Please try another product or specify the city where you want to buy.";
  }

  setChatMessages((previous) => [
    ...previous,
    { role: "user", text: question },
    { role: "assistant", text: response },
  ]);

  setChatInput("");
}
function handleSearch() {
    const productQuery = search.trim().toLowerCase();
    const cityQuery = city.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesProduct =
        product.name.toLowerCase().includes(productQuery);

      const matchesCity =
        cityQuery === "" ||
        product.city.toLowerCase().includes(cityQuery);

      return matchesProduct && matchesCity;
    });

    setResults(filtered);
    setSearched(true);
  }

 
  function handleRegistration(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRegistered(true);
  }

  return (
    <main className="min-h-screen text-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-green-800 p-6 text-white">
        <div>
           <h1 className="text-3xl font-bold">Msika AI</h1>
          <p className="mt-1">{t.tagline}</p>
        </div>

        <div>
          <label className="mr-2">{t.language}:</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="rounded-lg p-2 text-gray-900"
          >
            <option value="en">English</option>
            <option value="ny">Chichewa</option>
          </select>
        </div>
      </header>

      {!registered ? (
        <section className="mx-auto max-w-lg px-6 py-16">
          <div className="rounded-xl bg-white p-8 shadow">
            <h2 className="text-3xl font-bold">{t.welcome}</h2>
            <p className="mb-6 mt-3 text-gray-600">{t.description}</p>

            <form onSubmit={handleRegistration} className="space-y-4">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.name}
                className="w-full rounded-lg border p-4"
              />

              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phone}
                className="w-full rounded-lg border p-4"
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-green-700 p-4 font-bold text-white hover:bg-green-800"
              >
                {t.register}
              </button>
            </form>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-5xl px-6 py-12">
          <div className="mb-8 rounded-xl bg-white p-6 shadow">
            <h2 className="text-2xl font-bold">
              {t.account}: {name}
            </h2>
            <p className="mt-1 text-gray-600">{phone}</p>

            <div className="mt-6">
              <p className="mb-3 font-semibold">{t.switch}</p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setMode("buyer")}
                  className={`rounded-lg px-6 py-3 font-bold ${
                    mode === "buyer"
                      ? "bg-green-700 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {t.buyer}
                </button>

                <button
                  onClick={() => setMode("seller")}
                  className={`rounded-lg px-6 py-3 font-bold ${
                    mode === "seller"
                      ? "bg-green-700 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {t.seller}
                </button>
              </div>
            </div>
          </div>

          {mode === "buyer" ? (
            
            <div className="rounded-xl bg-white p-6 shadow">
              <div className="mb-8 rounded-xl bg-green-50 p-6 shadow">
  <h2 className="text-2xl font-bold text-green-800">
    🤖 Msika AI Shopping Assistant
  </h2>

  <p className="mt-2 text-gray-600">
    Tell me what you want to buy and where you want it.
  </p>

  {chatMessages.map((message, index) => (
    <div
      key={index}
      className="mt-4 whitespace-pre-line rounded-lg bg-white p-4"
    >
      <strong>
        {message.role === "user" ? "You: " : "Msika AI: "}
      </strong>
      {message.text}
    </div>
  ))}

  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
    <input
      value={chatInput}
      onChange={(event) => setChatInput(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter") handleAssistantMessage();
      }}
      placeholder="What would you like to buy?"
      className="flex-1 rounded-lg border p-4"
    />

    <button
      onClick={handleAssistantMessage}
      className="rounded-lg bg-green-700 px-6 py-4 font-bold text-white"
    >
      Send
    </button>
  </div>
</div>
              <h2 className="text-2xl font-bold">{t.buyer}</h2>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSearched(false);
                  }}
                  placeholder={t.product}
                  className="rounded-lg border p-4"
                />

                <select
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setSearched(false);
                  }}
                  className="rounded-lg border p-4"
                >
                  <option value="">{t.cities}</option>
                  <option value="Lilongwe">Lilongwe</option>
                  <option value="Blantyre">Blantyre</option>
                  <option value="Mzuzu">Mzuzu</option>
                  <option value="Zomba">Zomba</option>
                </select>
              </div>

              <button
                onClick={handleSearch}
                className="mt-4 w-full rounded-lg bg-green-700 p-4 font-bold text-white"
              >
                {t.search}
              </button>

              {searched && (
                <div className="mt-8">
                  <h3 className="mb-4 text-xl font-bold">{t.results}</h3>

                  {results.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {results.map((product, index) => (
                        <div key={index} className="rounded-lg border p-5">
                          <h4 className="font-bold">{product.name}</h4>
                          <p className="mt-2 text-green-700">{product.price}</p>
                          <p>City: {product.city}</p>
                          <p>Seller: {product.seller}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>{t.noResults}</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-white p-6 shadow">
              <h2 className="text-2xl font-bold">{t.sellerWelcome}</h2>
              <p className="mt-2 text-gray-600">{t.sellerDescription}</p>

              <div className="mt-6 rounded-lg border p-5">
  <h3 className="mb-4 text-xl font-bold">Add a New Product</h3>

  <input
    type="text"
    placeholder="Product name"
    className="mb-3 w-full rounded-lg border p-3"
  />

  <input
    type="number"
    placeholder="Price in Malawi Kwacha"
    className="mb-3 w-full rounded-lg border p-3"
  />

  <select className="mb-3 w-full rounded-lg border p-3">
    <option value="">Select your city</option>
    <option value="Lilongwe">Lilongwe</option>
    <option value="Blantyre">Blantyre</option>
    <option value="Mzuzu">Mzuzu</option>
    <option value="Zomba">Zomba</option>
  </select>

  <button className="rounded-lg bg-green-700 px-5 py-3 font-bold text-white">
    Add Product
  </button>
</div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[t.products, t.inquiries, t.orders, t.store].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-lg border bg-gray-50 p-6 font-semibold"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </section>
      )}

      <footer className="bg-gray-900 p-6 text-center text-white">
        © 2026 Msika AI. Connecting Malawi through technology.
      </footer>
    </main>
  );
}
