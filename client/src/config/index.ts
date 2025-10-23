export const addProductFormElements = [
  {
    "id": "title",
    "label": "Product Name",
    "type": "text",
    "placeholder": "Enter product name",
    "required": true
  },
  
  {
    "id": "category",
    "label": "Category",
    "type": "select",
    "required": true,
    "options": [
      { "value": "jeans", "label": "Jeans" },
      { "value": "tshirt", "label": "T-shirt" },
      { "value": "shirt", "label": "Shirt" },
      { "value": "hoodie", "label": "Hoodie" },
      { "value": "sweatshirts", "label": "Sweatshirts" }
    ]
  },
  {
    "id": "gender",
    "label": "Gender",
    "type": "select",
    "required": true,
    "options": [
      { "value": "men", "label": "Men" },
      { "value": "women", "label": "Women" },
      { "value": "girls", "label": "Girl" },
      { "value": "boys", "label": "Boy" }
    ]
  },
  {
    "id": "price",
    "label": "Price",
    "type": "number",
    "placeholder": "Enter product price",
    "required": true,
    "validation": {
      "min": 0.01
    }
  },
  {
    "id":"salePrice",
    "label":"SalePrice",
    "type":"number",
    "placeholder":"Enter product sale price",
    "required":false,
    "validation":{
      "min":0.01
    }
  },
  {
    "id": "size",
    "label": "Size",
    "type": "select",
    "required": true,
    "options": [
      { "value": "s", "label": "S" },
      { "value": "m", "label": "M" },
      { "value": "l", "label": "L" },
      { "value": "xl", "label": "XL" },
      { "value": "xxl", "label": "XXL" }
    ]
  },
  {
    "id": "brand",
    "label": "Brand",
    "type": "text",
    "placeholder": "Enter brand name",
    "required": true
  },
  {
    "id": "color",
    "label": "Color",
    "type": "text",
    "placeholder": "Enter color(s), e.g., Red, Blue",
    "required": true
  },
  {
    "id": "description",
    "label": "Description",
    "type": "textarea",
    "placeholder": "Enter product description",
    "required": true
  },
  {
    "id": "totalStock",
    "label": "Stock Quantity",
    "type": "number",
    "placeholder": "Enter available stock",
    "required": true,
    "validation": {
      "min": 0
    }
  },
  {
    "id": "tags",
    "label": "Tags",
    "type": "text",
    "placeholder": "Enter comma-separated tags",
    "required": false
  }
]


export const ShoppingViewHeaderMenuItems = [
  {
    id:'home',
    label:"Home",
    path:"/shop/home"
  },
  {
    id:"men",
    label:"Men",
    path:"/shop/listings"
  },{
    id:"women",
    label:"Women",
    path:"/shop/listings"
  },
  {
    id:"girls",
    label:"Girls",
    path:"/shop/listings"
  },{
    id:"boys",
    label:"Boys",
    path:"/shop/listings"
  }
]

export const FilterOptions = {
  gender: [
    { id: "men", label: "Men" },
    { id: "women", label: "Women" },
    { id: "girls", label: "Girls" },
    { id: "boys", label: "Boys" },
  ],

  category: [
    { id: "jeans", label: "Jeans" },
    { id: "tshirt", label: "T-shirt" },
    { id: "shirt", label: "Shirt" },
    { id: "hoodie", label: "Hoodie" },
    { id: "sweatshirts", label: "Sweatshirts" },
  ],

  size: [
    { id: "xs", label: "XS" },
    { id: "s", label: "S" },
    { id: "m", label: "M" },
    { id: "l", label: "L" },
    { id: "xl", label: "XL" },
  ],

  color: [
    { id: "black", label: "Black" },
    { id: "white", label: "White" },
    { id: "blue", label: "Blue" },
    { id: "red", label: "Red" },
    { id: "green", label: "Green" },
  ],

  priceRange: [
    { id: "0-499", label: "0 - 499" },
    { id: "500-999", label: "500 - 999" },
    { id: "1000-1999", label: "1000 - 1999" },
    { id: "2000+", label: "2000+" },
  ],
};


export const SortOptions = [
  { id: "price_low_high", label: "Price: Low to High" },
  { id: "price_high_low", label: "Price: High to Low" },
  { id: "newest", label: "Newest First" },
];

