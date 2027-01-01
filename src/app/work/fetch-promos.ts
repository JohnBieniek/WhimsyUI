export type FetchPromo = {
  src: string;
  caption: string;
  width: number;
  height: number;
};

type FetchPromoGroup = {
  id: string;
  title: string;
  description: string;
  photos: FetchPromo[];
};

function promo(name: string, caption: string, width: number, height: number): FetchPromo {
  return { src: `/work/fetch/promos/${name}.jpg`, caption, width, height };
}

export const fetchPromoGroups: FetchPromoGroup[] = [
  {
    id: "fetch-market",
    title: "Market",
    description: "Pantry finds, cold drinks, and little treats to pick up on your next visit.",
    photos: [
      promo("pantry-meals", "Shelves of ready-to-heat meals, soups, pasta, and tamales.", 1536, 2048),
      promo("noodles-and-meal-kits", "Noodles, skillet meals, chili crisp, and meal kits in the market.", 1536, 2048),
      promo("cold-drinks", "A colorful selection of cold drinks, sodas, and canned coffee.", 1536, 2048),
      promo("bottled-dressings", "Bottled dressings and vinaigrettes, ready for the pantry.", 2048, 1536),
      promo("cookies-and-milk", "A bag of Bitty Bites chocolate chip cookies alongside Jubilee’s Super Milk.", 1536, 2048),
    ],
  },
  {
    id: "fetch-deli",
    title: "Deli",
    description: "Fresh salads, generous sandwiches, warm bowls, and something sweet from the deli.",
    photos: [
      promo("rainbow-salad", "Rainbow salad with crisp vegetables and sunflower seeds.", 1811, 2048),
      promo("rainbow-salad-to-go", "Fetch’s Rainbow Salad packed and ready to take away.", 2048, 2014),
      promo("stacked-sandwich", "A stacked deli sandwich with sliced meat, cheese, and red onion.", 1080, 1440),
      promo("party-sub", "A long party sub layered with deli meats, cheese, lettuce, and tomato.", 1080, 810),
      promo("quiche-and-salad", "A slice of quiche with a side salad, dressing, and cold brew.", 1080, 810),
      promo("warm-soup", "A warm bowl of creamy soup by the deli window.", 1536, 2048),
      promo("sweet-bite-and-cold-brew", "A sweet baked bite paired with a can of cold-brew coffee.", 768, 1024),
      promo("energy-bites-and-oat-milk", "Chocolate energy bites with a carton of oat milk.", 1080, 1440),
      promo("chocolate-cupcakes", "Chocolate cupcakes finished with generous swirls of frosting.", 1536, 2048),
      promo("cream-filled-chocolate-cake", "Cream-filled chocolate cake with downtown Brooklyn in the background.", 2048, 1536),
    ],
  },
  {
    id: "fetch-holidays",
    title: "Holidays",
    description: "From pumpkins to peppermint, seasonal treats and festive corners bring a little extra cheer.",
    photos: [
      promo("holiday-coffee-bar", "A wreath with a red bow above Fetch’s coffee bar.", 1536, 2048),
      promo("holiday-cookie-decorating", "Gingerbread cookies, colorful candies, and red, white, and green sprinkles.", 1536, 2048),
      promo("candy-canes", "Wrapped red-and-white candy canes ready for the holidays.", 1536, 2048),
      promo("holiday-chocolate-treat", "A wrapped chocolate-covered treat in front of a festive wreath.", 1536, 2048),
      promo("holiday-breakfast-sandwich", "An egg breakfast sandwich with Fetch’s holiday wreath and coffee bar behind it.", 1536, 2048),
      promo("holiday-lights", "Fetch’s interior glowing with colorful holiday lights after dark.", 1080, 810),
      promo("evening-storefront", "Fetch’s warmly lit storefront with holiday decorations visible inside.", 2048, 1555),
      promo("autumn-comfort-food", "A takeaway bowl topped with shredded cheese beside an autumn pumpkin.", 1080, 1440),
      promo("autumn-coffee", "A Fetch coffee cup with pumpkins and a drizzled pastry in the background.", 1080, 1440),
    ],
  },
];
