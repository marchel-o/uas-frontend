import type { SeedClient } from "./client";

type SeedProduct = {
  name: string;
  sku: string;
  category: string;
  buyPrice: number | null;
  price: number;
  stock: number;
  isActive?: boolean;
  image?: string;
};

export const products: SeedProduct[] = [
  { name: "Aqua Air Mineral 600ml", sku: "8991079193170", category: "Minuman", buyPrice: 2800, price: 3500, stock: 96, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-10881878/aqua_aqua_air_mineral_botol_600_ml_full01_xun5ci.webp" },
  { name: "Ultra Milk Full Cream 250ml", sku: "8991158386349", category: "Minuman", buyPrice: 4900, price: 5800, stock: 48, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-10783689/ultra_jaya_ultra_milk_full_cream_250_ml_full01_kqkpea.webp" },
  { name: "Teh Pucuk Harum 350ml", sku: "8991237579518", category: "Minuman", buyPrice: 3000, price: 3700, stock: 72, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//86/MTA-3421184/teh-pucuk_teh-pucuk-harum-jasmine-350-ml_full02.jpg" },
  { name: "Coca-Cola 390ml", sku: "8991316772687", category: "Minuman", buyPrice: 4600, price: 5500, stock: 3, image: "https://yoline.co.id/media/products/ProductCocacolabtl390ml.jpg" },
  { name: "Good Day Cappuccino 250ml", sku: "8991395965857", category: "Minuman", buyPrice: 5200, price: 6200, stock: 0, image: "https://yoline.co.id/media/products/ProductGooddayoriginalecappuccin.webp" },
  { name: "Fanta Strawberry 390ml", sku: "8991475159022", category: "Minuman", buyPrice: 4600, price: 5500, stock: 0, isActive: false, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/MTA-10783543/fanta_fanta_strawberry_pet_390_ml_full02_lwuw9ln2.jpeg" },
  { name: "Indomie Goreng Spesial 85g", sku: "8991554352191", category: "Makanan Instan", buyPrice: 2750, price: 3100, stock: 120, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//catalog-image/94/MTA-132405770/indomie_mie_goreng_-_indomie_goreng_special_85g_1_pcs_full02_fc331e16.jpg" },
  { name: "Mie Sedaap Soto 75g", sku: "8991633545360", category: "Makanan Instan", buyPrice: 2650, price: 3000, stock: 84, image: "https://coreimages.lottemart.co.id/ord/06/1088175000" },
  { name: "Pop Mie Ayam Bawang 75g", sku: "8991712738539", category: "Makanan Instan", buyPrice: 4800, price: 5600, stock: 40, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-21765341/pop_mie_pop_mie_rasa_ayam_bawang_75gr_cup_full01_mhd2j382.jpg" },
  { name: "ABC Sarden Saus Tomat 155g", sku: "8991791931708", category: "Makanan Instan", buyPrice: 8900, price: 10500, stock: 25, image: "https://down-id.img.susercontent.com/file/sg-11134201-822yy-mhzkb2juqups5b" },
  { name: "Chitato Sapi Panggang 68g", sku: "8991871124877", category: "Makanan Ringan", buyPrice: 9700, price: 11500, stock: 36, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//84/MTA-20044216/chitato_chitato_sapi_panggang_-68_g-_full02.jpg" },
  { name: "Qtela Singkong Original 60g", sku: "8991950318043", category: "Makanan Ringan", buyPrice: 7600, price: 8900, stock: 4, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-182387485/indofood_full01-e5d55d9e.webp" },
  { name: "Oreo Vanilla 133g", sku: "8992029511211", category: "Makanan Ringan", buyPrice: null, price: 9800, stock: 52, image: "https://s3.belanjapasti.com/media/image/oreo-vanilla-133g-153676.jpg" },
  { name: "SilverQueen Chunky Bar 58g", sku: "8992108704381", category: "Makanan Ringan", buyPrice: 10900, price: 12900, stock: 0, image: "https://tastysnack.id/cdn/shop/files/10_763da828-49f7-4077-b83f-d8d85ea4ba5a_1024x.png?v=1708567894" },
  { name: "Bimoli Minyak Goreng Pouch 2L", sku: "8992187897554", category: "Kebutuhan Dapur", buyPrice: 36500, price: 41000, stock: 30, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//93/MTA-50605552/bimoli_bimoli-minyak-goreng-pouch--2000-ml-_full04.jpg" },
  { name: "Gulaku Gula Pasir 1kg", sku: "8992267090721", category: "Kebutuhan Dapur", buyPrice: 16200, price: 18000, stock: 60, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-21846462/gulaku_gulaku_gula_premium_1kg_pak_full01_fyai2vou.jpg" },
  { name: "Sania Beras Premium 5kg", sku: "8992346283891", category: "Kebutuhan Dapur", buyPrice: 68000, price: 76000, stock: 18, image: "https://id-test-11.slatic.net/p/31e81180987f1aafa7f49f31169aada9.jpg" },
  { name: "Pepsodent Pencegah Gigi Berlubang 190g", sku: "8992425477067", category: "Perawatan Diri", buyPrice: 12300, price: 14500, stock: 38, image: "https://www.mandjur.co.id/cdn/shop/files/Pepsodent-Pencegah-Gigi-Berlubang-190-Gr---kemasan-depan.webp?v=1785910945" },
  { name: "Lifebuoy Sabun Cair Total 10 400ml", sku: "8992504670235", category: "Perawatan Diri", buyPrice: 17800, price: 21000, stock: 27, image: "https://assets.unileversolutions.com/v1/142232560.png" },
  { name: "Sunsilk Shampoo Hitam Berkilau 170ml", sku: "8992583863405", category: "Perawatan Diri", buyPrice: null, price: 24900, stock: 22, image: "https://ebelanja.id/_next/image?url=https%3A%2F%2Fs3.belanjapasti.com%2Fmedia%2Fimage%2Fsunsilk-shampoo-black-shine-botol-170ml-959809.jpg&w=1080&q=75" },
  { name: "Rinso Anti Noda 770g", sku: "8992663056574", category: "Kebersihan Rumah", buyPrice: 21500, price: 24500, stock: 33, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-6647383/rinso_rinso_full01.jpg" },
  { name: "Sunlight Jeruk Nipis 755ml", sku: "8992742249743", category: "Kebersihan Rumah", buyPrice: 17200, price: 19500, stock: 5, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//101/MTA-3390895/sunlight_-sunlight-jeruk-nipis-sabun-cuci-piring--755-ml-_full02.jpg" },
  { name: "Tolak Angin Cair 15ml", sku: "8992821442911", category: "Obat & Kesehatan", buyPrice: 2900, price: 3500, stock: 90, image: "https://d3bbrrd0qs69m4.cloudfront.net/images/product/large/apotek_online_k24klik_2025032103101223085_tolak-angin-plus-madu.jpg" },
  { name: "Panadol Biru 10 Kaplet", sku: "8992900636088", category: "Obat & Kesehatan", buyPrice: 10100, price: 12000, stock: 0, isActive: false, image: "https://siplah.blibli.com/data/images/SKAL-0029-00037/474e6500-e4fc-474d-bbf2-fd0e9509b174.png" },
];

export async function seedProducts(
  prisma: SeedClient,
  categoryMap: Map<string, number>
) {
  const productMap = new Map<string, number>();

  for (const product of products) {
    const categoryId = categoryMap.get(product.category);

    if (!categoryId) {
      throw new Error(`Kategori tidak ditemukan: ${product.category}`);
    }

    const record = await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: {
        name: product.name,
        sku: product.sku,
        buyPrice: product.buyPrice,
        price: product.price,
        stock: product.stock,
        isActive: product.isActive ?? true,
        image: product.image ?? null,
        categoryId,
      },
      select: { id: true },
    });

    productMap.set(product.sku, record.id);
  }

  return productMap;
}
