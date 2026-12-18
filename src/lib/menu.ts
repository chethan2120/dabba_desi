/**
 * Namma Dabba Box Menu.
 * Source: "Namma Dabba_Menu_Aggregators.pdf". Names, items and base prices are copied exactly from it.
 * GST and packaging are charged on top (confirmed on WhatsApp) and are never added into `price`.
 */

export const MENU_TITLE = "Namma Dabba Box Menu";
export const MENU_TAGLINE = "Soulful homely food in each dabba.";
export const GST_PERCENT = 5;
export const PACKAGING_FEE = 15;

export type MenuItem = {
  id: string;
  name: string;
  items: string;
  /** Base price in rupees, before GST and packaging. */
  price: number;
  image: string;
  alt: string;
};

function menuImage(id: string, width: number) {
  return `${import.meta.env.BASE_URL}images/menu/${id}-${width}.jpg`;
}

export function menuImageSrcSet(id: string) {
  return `${menuImage(id, 480)} 480w, ${menuImage(id, 960)} 960w`;
}

export const menuItems: MenuItem[] = [
  {
    id: "light-meal",
    name: "Light Meal",
    items: "3 Phulkas, Veg Gravy Curry, Salad",
    price: 139,
    image: menuImage("light-meal", 960),
    alt: "Dabba with phulkas, a vegetable curry and a salad of onion, cucumber and green chilli",
  },
  {
    id: "dal-chawal-thali",
    name: "Dal Chawal Thali",
    items: "Dal, Rice, Dry Veg Curry, Salad, Papad, Pickle",
    price: 149,
    image: menuImage("dal-chawal-thali", 960),
    alt: "Dabba with yellow dal, jeera rice, dry bhindi, pickle and salad",
  },
  {
    id: "regular-thali",
    name: "Regular Thali",
    items: "2 Phulkas, Veg Gravy Curry, Rice, Dal, Salad, Papad, Pickle",
    price: 179,
    image: menuImage("regular-thali", 960),
    alt: "Dabba with phulka, dal, a vegetable curry, jeera rice, papad and salad",
  },
  {
    id: "paratha-thali",
    name: "Paratha Thali",
    items: "Paratha, Dal, Rice, Curds, Salad, Papad, Pickle",
    price: 189,
    image: menuImage("paratha-thali", 960),
    alt: "Dabba with paratha, dal, curd, pickle, jeera rice, papad and salad",
  },
  {
    id: "paneer-ki-thali",
    name: "Paneer ki Thali",
    items: "2 Phulkas, Paneer Gravy Curry, Rice, Dal, Salad, Papad, Pickle",
    price: 249,
    image: menuImage("paneer-ki-thali", 960),
    alt: "Dabba with phulkas, paneer gravy, dal, pickle, jeera rice, papad and salad",
  },
  {
    id: "dal-makhani-paratha-thali",
    name: "Dal Makhani Paratha Thali",
    items: "Paratha, Veg Gravy Curry, Dal Makhani, Rice, Papad, Salad, Pickle, Dessert",
    price: 299,
    image: menuImage("dal-makhani-paratha-thali", 960),
    alt: "Dabba with layered paratha, dal makhani, a vegetable curry, rice, papad, salad and gulab jamun",
  },
  {
    id: "special-thali",
    name: "Special Thali",
    items: "3 Pooris or Phukas, Paneer Gravy Curry, Dry Veg Curry, Pulao, Dal, Dessert, Pickle, Salad, Raita",
    price: 349,
    image: menuImage("special-thali", 960),
    alt: "Dabba with pooris, paneer gravy, dal, pea pulao, raita, salad and dessert",
  },
];

export function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
