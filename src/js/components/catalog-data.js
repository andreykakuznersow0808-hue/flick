export const products = [
  {
    id: 'logitech-white',
    brand: 'Logitech',
    name: 'G Pro X Superlight 2',
    color: 'Белый',
    price: 13990,
    weight: '60 г',
    dpi: '44 000',
    sensor: 'HERO 2',
    connection: 'LIGHTSPEED 2.4 ГГц',
    battery: '95 часов',
    image: 'img/products/white.png',
    views: {
      left: 'img/products/side.png',
      center: 'img/products/white.png',
      right: 'img/products/bottom.png'
    }
  },
  {
    id: 'razer-black',
    brand: 'Razer',
    name: 'Viper V3 Pro',
    color: 'Чёрный',
    price: 15490,
    weight: '54 г',
    dpi: '35 000',
    sensor: 'Focus Pro 35K Gen-2',
    connection: 'HyperSpeed Wireless',
    battery: '95 часов',
    image: 'img/products/black.png',
    views: {
      left: 'img/products/black1.png',
      center: 'img/products/black.png',
      right: 'img/products/black2.png'
    }
  },
  {
    id: 'pulsar-prx',
    brand: 'Pulsar',
    name: 'X2 CrazyLight 2 PRX',
    color: 'Синий',
    price: 12990,
    weight: '35 г',
    dpi: '32 000',
    sensor: 'XS-1',
    connection: '2.4 ГГц / USB-C',
    battery: '80 часов',
    image: 'img/products/prx.png',
    views: {
      left: 'img/products/prx1.png',
      center: 'img/products/prx.png',
      right: 'img/products/prx2.png'
    }
  },
  {
    id: 'razer-red',
    brand: 'Razer',
    name: 'Viper V3 Pro SEN',
    color: 'Красный',
    price: 16990,
    weight: '54 г',
    dpi: '35 000',
    sensor: 'Focus Pro 35K Gen-2',
    connection: 'HyperSpeed Wireless',
    battery: '95 часов',
    image: 'img/products/red.png',
    views: {
      left: 'img/products/red1.png',
      center: 'img/products/red.png',
      right: 'img/products/red2.png'
    }
  },
  {
    id: 'pulsar-x2',
    brand: 'Pulsar',
    name: 'X2 v3 Mini',
    color: 'Чёрный',
    price: 9990,
    weight: '52 г',
    dpi: '32 000',
    sensor: 'XS-1',
    connection: '2.4 ГГц / USB-C',
    battery: '100 часов',
    image: 'img/products/x2.png',
    views: {
      left: 'img/products/x21.png',
      center: 'img/products/x2.png',
      right: 'img/products/x22.png'
    }
  },
  {
    id: 'logitech-pink',
    brand: 'Logitech',
    name: 'G Pro X Superlight 2',
    color: 'Розовый',
    price: 14490,
    weight: '60 г',
    dpi: '44 000',
    sensor: 'HERO 2',
    connection: 'LIGHTSPEED 2.4 ГГц',
    battery: '95 часов',
    image: 'img/products/pink.png',
    views: {
      left: 'img/products/pink1.png',
      center: 'img/products/pink.png',
      right: 'img/products/pink2.png'
    }
  },
  {
    id: 'attack-shark',
    brand: 'Attack Shark',
    name: 'X3',
    color: 'Чёрный',
    price: 3490,
    weight: '49 г',
    dpi: '26 000',
    sensor: 'PixArt PAW3395',
    connection: '2.4 ГГц / USB-C',
    battery: '200 часов',
    image: 'img/products/shark.png',
    views: {
      left: 'img/products/shark1.png',
      center: 'img/products/shark.png',
      right: 'img/products/shark2.png'
    }
  },
  {
    id: 'vxe-dragonfly',
    brand: 'VXE',
    name: 'Dragonfly R1 Pro Max',
    color: 'Чёрный',
    price: 4490,
    weight: '54 г',
    dpi: '26 000',
    sensor: 'PixArt PAW3395',
    connection: '2.4 ГГц / USB-C',
    battery: '150 часов',
    image: 'img/products/vxe.png',
    views: {
      left: 'img/products/vxe1.png',
      center: 'img/products/vxe.png',
      right: 'img/products/vxe2.png'
    }
  },
  {
    id: 'atk-f1',
    brand: 'ATK',
    name: 'Blazing Sky F1 Pro',
    color: 'Чёрный',
    price: 6990,
    weight: '45 г',
    dpi: '42 000',
    sensor: 'PixArt PAW3950 Ultra',
    connection: '2.4 ГГц / USB-C',
    battery: '120 часов',
    image: 'img/products/atk.png',
    views: {
      left: 'img/products/atk1.png',
      center: 'img/products/atk.png',
      right: 'img/products/atk2.png'
    }
  }
];

export const formatPrice = (price) => `${price.toLocaleString('ru-RU')} ₽`;
