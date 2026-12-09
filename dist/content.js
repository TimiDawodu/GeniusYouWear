const photo = (id, alt) => ({ image: 'assets/photos/' + id + '.webp', alt });

export const storefront = {
  brand: { name: 'Genius You Wear', logo: 'assets/genius-you-wear-logo.png' },
  films: [
    { poster: photo(3421683).image, position: 'center 44%', title: 'Urban Wear', url: '#urban-wear', action: 'Explore Urban Wear' },
    { poster: photo(6455783).image, position: 'center 44%', title: 'Active Wear', url: '#active-wear', action: 'Explore Active Wear' },
  ],
  features: [
    { ...photo(33545072, 'Fashion portrait in Johannesburg'), collection: 'Afro Urban', title: 'Patterned Streetwear', url: '#afro-urban' },
    { ...photo(2588432, 'Green sneakers styled with dark trousers'), collection: 'Foot wear', title: 'Colourblock Sneakers', url: '#foot-wear' },
  ],
  drop: {
    copy: '',
    looks: [
      photo(10024021, 'Black hooded outfit'),
      photo(32206714, 'Contemporary African fashion look'),
      photo(28758239, 'Oversized tee and shorts'),
      photo(30456542, 'Patterned jacket styled for the street'),
      photo(30900487, 'Sleeveless denim outfit'),
    ],
  },
  products: [
    { ...photo(7298671, 'Two-piece activewear outfit'), title: 'Two-Piece Activewear Set', price: '₦ 28,000.00 NGN' },
    { ...photo(17795009, 'Graphic tee and jeans'), title: 'Graphic T-Shirt', price: '₦ 19,500.00 NGN' },
    { ...photo(20660460, 'Printed off-shoulder dress'), title: 'Off-Shoulder Print Dress', price: '₦ 42,000.00 NGN' },
    { ...photo(6748265, 'Colourful sneaker close-up'), title: 'Colourblock Sneakers', price: '₦ 48,000.00 NGN' },
  ],
  streetwear: [
    { ...photo(1040424, 'Graphic crewneck'), title: 'Graphic Crewneck', price: '₦ 24,000.00 NGN' },
    { ...photo(34582210, 'Black streetwear hoodie'), title: 'Black Pullover Hoodie', price: '₦ 32,000.00 NGN' },
    { ...photo(28883822, 'Denim jacket and shorts'), title: 'Denim Jacket', price: '₦ 38,000.00 NGN' },
  ],
  collections: [
    { id: 'active-wear', title: 'Active Wear', ...photo(7940288, 'Athlete wearing black activewear in a gym') },
    { id: 'urban-wear', title: 'Urban Wear', ...photo(29600851, 'Dark streetwear styled on a city street') },
    { id: 'afro-urban', title: 'Afro Urban', ...photo(20417596, 'African streetwear portrait with patterned outerwear') },
    { id: 'foot-wear', title: 'Foot wear', ...photo(8381350, 'Colourful lace-up sneakers') },
  ],
  shopDepartments: [
    {
      menu: '#mens-menu',
      groups: [
        { title: 'Men’s Tops', links: [['Graphic Tees', 'graphic-tees'], ['Big and Tall', 'big-and-tall'], ['Hoodies & Crewnecks', 'hoodies']] },
        { title: 'Men’s Bottoms', links: [['Joggers & Sweats', 'joggers'], ['Denim', 'denim'], ['Shorts', 'shorts']] },
        { title: 'Accessories', links: [['Headwear', 'headwear'], ['Footwear', 'foot-wear'], ['Socks', 'socks'], ['Underwear', 'underwear'], ['Lifestyle', 'lifestyle']] },
      ],
      promos: [
        { id: 'urban-wear', title: 'Men’s Streetwear', ...photo(29600851, 'Dark streetwear styled on a city street') },
        { id: 'hoodies', title: 'Men’s Hoodies', ...photo(5319512, 'A man in a black hoodie') },
      ],
    },
    {
      menu: '#womens-menu',
      groups: [
        { title: 'Women’s Tops', links: [['Graphic Tees', 'graphic-tees'], ['Crop Tops', 'crop-tops'], ['Hoodies', 'hoodies'], ['Crop Hoodies', 'crop-hoodies'], ['Outerwear', 'outerwear']] },
        { title: 'Women’s Bottoms', links: [['Shorts', 'shorts'], ['Joggers', 'joggers']] },
        { title: 'Women’s Accessories', links: [['Headwear', 'headwear'], ['Socks', 'socks'], ['Underwear', 'underwear'], ['Lifestyle', 'lifestyle']] },
      ],
      promos: [
        { id: 'graphic-tees', title: 'Women’s Graphic Tees', ...photo(17795009, 'Pink graphic tee') },
        { id: 'crop-hoodies', title: 'Women’s Hoodies', ...photo(31573887, 'Cropped hoodie in a studio') },
      ],
    },
  ],
  categories: [
    { id: 'graphic-tees', title: 'Graphic Tees', ...photo(17795009, 'Pink graphic tee') },
    { id: 'big-and-tall', title: 'Big and Tall', ...photo(28758239, 'Relaxed oversized top') },
    { id: 'hoodies', title: 'Hoodies & Crewnecks', ...photo(3421693, 'Hoodie styled on a city street') },
    { id: 'joggers', title: 'Joggers & Sweats', ...photo(10024021, 'Black joggers and matching hoodie') },
    { id: 'denim', title: 'Denim', ...photo(30900487, 'Blue denim separates') },
    { id: 'shorts', title: 'Shorts', ...photo(16654402, 'Denim shorts detail') },
    { id: 'crop-tops', title: 'Crop Tops', ...photo(13449658, 'Red crop top and shorts') },
    { id: 'crop-hoodies', title: 'Crop Hoodies', ...photo(31573887, 'Cropped hoodie in a studio') },
    { id: 'outerwear', title: 'Outerwear', ...photo(28883822, 'Denim outerwear') },
    { id: 'headwear', title: 'Headwear', ...photo(9908140, 'Black baseball cap') },
    { id: 'socks', title: 'Socks', ...photo(14037317, 'Printed socks styled with sandals') },
    { id: 'underwear', title: 'Underwear', ...photo(3993401, 'Assorted underwear laid out in rows') },
    { id: 'lifestyle', title: 'Lifestyle', ...photo(32085555, 'Streetwear accessories and sneakers') },
  ],
  lookbook: [
    photo(35406033, 'Streetwear in an urban setting'),
    photo(28649427, 'Contemporary African fashion in a studio'),
    photo(33258430, 'Two models in coordinated monochrome outfits'),
    photo(35276466, 'Casual summer fashion'),
    photo(5149178, 'Activewear at an outdoor gym'),
  ],
};
