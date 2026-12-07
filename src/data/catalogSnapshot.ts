import { Category, HomeSectionKey, Product } from '../types/domain';
import { normalizeProductName } from '../utils/format';

export const BRAND_ASSETS = {
  storeName: 'Lileamar Salgados',
  tagline: 'Salgados fritos e assados na hora, bebidas geladas e programa de fidelidade.',
  logoUrl:
    'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/marca%2F1787758538453_logo.jpg?alt=media&token=cf6edd9b-dc72-41fa-b27f-7c8b5ecfaf2f',
  loyaltyBannerUrl:
    'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/promocoes%2F1794846620984_promo.jpg?alt=media&token=e4f140d3-83d9-421b-9c9a-a9c8d7bcb664',
} as const;

export const CATEGORIES: Category[] = [
  { id: 'inicio', label: 'Destaques', firestoreName: 'Início' },
  { id: 'salgados-fritos', label: 'Salgados Fritos', firestoreName: 'Salgados fritos' },
  { id: 'salgados-assados', label: 'Salgados Assados', firestoreName: 'Salgados assados' },
  { id: 'molhos', label: 'Molhos', firestoreName: 'Molhos' },
  { id: 'bebidas', label: 'Bebidas', firestoreName: 'Bebidas' },
  { id: 'doces', label: 'Doces', firestoreName: 'Doces' },
];

interface RawProductSeed {
  id: string;
  name: string;
  category: string;
  price: number;
  hasLoyaltyPoints: boolean;
  imageUrl: string;
  description: string;
}

const HOME_SECTION_MAP: Record<string, HomeSectionKey[]> = {
  'pastel-chocolate': ['mais-pedidos'],
  'pastel-sonho-de-valsa': ['mais-pedidos'],
  'enroladinho-de-presunto-e-queijo': ['mais-pedidos'],
  'pastel-queijo': ['mais-pedidos'],
  salsicha: ['promocoes'],
  croquete: ['promocoes'],
  'pastel-carne': ['experimentar'],
  'pastel-palmito': ['experimentar'],
  'pastel-suflair': ['experimentar'],
};

const CATEGORY_MAP: Record<
  string,
  { id: Exclude<Category['id'], 'inicio'>; label: string }
> = {
  Molhos: { id: 'molhos', label: 'Molhos' },
  'Salgados fritos': { id: 'salgados-fritos', label: 'Salgados Fritos' },
  'Salgados assados': { id: 'salgados-assados', label: 'Salgados Assados' },
  Bebidas: { id: 'bebidas', label: 'Bebidas' },
  Doces: { id: 'doces', label: 'Doces' },
};

const RAW_PRODUCTS: RawProductSeed[] = [
  {
    id: 'molho-de-pimenta-30ml',
    name: 'Molho de pimenta 30ml',
    category: 'Molhos',
    price: 1.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1789739252579_MolhoPimenta1.jpg?alt=media&token=c73b7820-8932-4f51-9c61-9f11f7d41448',
    description: 'Molho de pimenta, receita da casa.',
  },
  {
    id: 'molho-de-alho-30ml',
    name: 'Molho de alho 30ml',
    category: 'Molhos',
    price: 1.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1789739236474_MolhoAlho1.jpg?alt=media&token=6c61d19c-df42-4e8e-9293-244dd793adf8',
    description: 'Molho de alho receita da casa.',
  },
  {
    id: 'pastel-chocolate',
    name: 'Pastel Chocolate',
    category: 'Salgados fritos',
    price: 10.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-19-1784157017523-WhatsApp-Image-2026-07-15-at-15.41.32-1-.jpeg?alt=media&token=7ad4227e-ff07-41ed-8e9a-a55044a0108b',
    description:
      'Pastel de chocolate com massa leve e crocante, recheado com um delicioso chocolate cremoso que derrete a cada mordida.',
  },
  {
    id: 'pastel-sonho-de-valsa',
    name: 'Pastel Sonho de Valsa',
    category: 'Salgados fritos',
    price: 11.5,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-16-1784157015385-WhatsApp-Image-2026-07-15-at-15.41.31-3-.jpeg?alt=media&token=14578007-b7ea-4bf4-a1c8-a69e09a121ad',
    description:
      'Pastel preparado com massa leve e crocante, recheado com o sabor irresistível do clássico bombom: chocolate ao leite, creme de castanha de caju e amendoim.',
  },
  {
    id: 'enroladinho-de-presunto-e-queijo',
    name: 'Enroladinho de presunto e queijo',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1784142095286_WhatsApp%20Image%202026-07-15%20at%2015.41.32%20(3).jpeg?alt=media&token=7802a45b-0580-4748-a7ef-fefcee64f1e7',
    description:
      'Enrolado de presunto e mussarela com massa macia, dourada e saborosa, recheado com presunto selecionado e queijo derretido na medida certa.',
  },
  {
    id: 'pastel-vento',
    name: 'Pastel Vento',
    category: 'Salgados fritos',
    price: 4.5,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-01-1784157004167-WhatsApp-Image-2026-07-15-at-15.41.28.jpeg?alt=media&token=ffacb952-6246-410c-a91b-6edaa4765953',
    description:
      'Pastel de vento com massa leve, sequinha e crocante. Simples, tradicional e perfeito para quem aprecia o sabor da massa dourada.',
  },
  {
    id: 'pastel-carne',
    name: 'Pastel Carne',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-12-1784157012711-WhatsApp-Image-2026-07-15-at-15.41.30-5-.jpeg?alt=media&token=b6e8d379-b302-4263-9010-2b753cc4bd5c',
    description:
      'Pastel com massa leve, sequinha e crocante, recheado com carne bovina temperada na medida certa com ingredientes selecionados.',
  },
  {
    id: 'espeto-frango',
    name: 'Espeto Frango',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1784810337757_WhatsApp%20Image%202026-07-23%20at%2009.12.40%20(1).jpeg?alt=media&token=f6263f70-794b-4cba-9ec1-17829ab5e50b',
    description:
      'Crocante por fora e suculento por dentro, preparado com pedaços de frango temperado, empanados e fritos até ficarem douradinhos.',
  },
  {
    id: 'pastel-palmito',
    name: 'Pastel Palmito',
    category: 'Salgados fritos',
    price: 10.5,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-11-1784157012012-WhatsApp-Image-2026-07-15-at-15.41.30-4-.jpeg?alt=media&token=9589e5d1-818a-4dfb-b45e-e2c21399d09b',
    description:
      'Pastel com massa leve, sequinha e crocante, recheado com um delicioso creme de palmito. Uma opção clássica e cremosa.',
  },
  {
    id: 'pastel-queijo',
    name: 'Pastel Queijo',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-15-1784157014793-WhatsApp-Image-2026-07-15-at-15.41.31-2-.jpeg?alt=media&token=a7102a00-75ae-448d-b8e9-ad96c1d35569',
    description:
      'Pastel de queijo com massa leve, sequinha e crocante, recheado com queijo mussarela derretido e muito sabor.',
  },
  {
    id: 'pastel-frango-com-catupiry',
    name: 'Pastel Frango com Catupiry',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1784138491835_Pastel_frango.png?alt=media&token=8248961e-9b5c-4c42-a7fc-345c3d281405',
    description:
      'Pastel de frango com catupiry, preparado com massa leve, sequinha e crocante, recheado com frango desfiado bem temperado e catupiry cremoso.',
  },
  {
    id: 'pastel-frango-cheddar',
    name: 'Pastel Frango Cheddar',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-10-1784157011225-WhatsApp-Image-2026-07-15-at-15.41.30-3-.jpeg?alt=media&token=6744bc02-ecff-4703-9ae9-aa710b5e7883',
    description:
      'Pastel de frango com cheddar, preparado com massa leve, sequinha e crocante, recheado com frango desfiado temperado e cheddar marcante.',
  },
  {
    id: 'pastel-chocolate-com-queijo',
    name: 'Pastel Chocolate com Queijo',
    category: 'Salgados fritos',
    price: 11.5,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1784810415121_WhatsApp%20Image%202026-07-23%20at%2009.12.40.jpeg?alt=media&token=df04f733-6fa4-45f7-81f1-28d65ac3dcea',
    description:
      'Massa crocante e douradinha, recheada com chocolate cremoso e queijo derretido.',
  },
  {
    id: 'quibe',
    name: 'Quibe',
    category: 'Salgados fritos',
    price: 8.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-25-1784157021545-WhatsApp-Image-2026-07-15-at-15.41.33-1-.jpeg?alt=media&token=6c9423e3-0aeb-4d17-b33e-291c88e9d04c',
    description:
      'Quibe recheado com presunto e mussarela, casquinha dourada e crocante por fora e recheio suculento por dentro.',
  },
  {
    id: 'pastel-prestigio',
    name: 'Pastel Prestígio',
    category: 'Salgados fritos',
    price: 11.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1784810302991_WhatsApp%20Image%202026-07-23%20at%2009.12.39.jpeg?alt=media&token=451c9b37-5319-49cf-b754-f51469d4de1c',
    description:
      'Massa crocante e douradinha, recheada com chocolate cremoso e coco ralado.',
  },
  {
    id: 'pastel-calabresa',
    name: 'Pastel Calabresa',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-09-1784157009921-WhatsApp-Image-2026-07-15-at-15.41.30-2-.jpeg?alt=media&token=eb808fd5-c1ef-41a0-8fb9-1676f79c5dc0',
    description:
      'Pastel de calabresa selecionada temperada com cebola, tomate e orégano, com toque de mussarela ralada e catupiry.',
  },
  {
    id: 'pastel-ouro-branco',
    name: 'Pastel Ouro Branco',
    category: 'Salgados fritos',
    price: 11.5,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-24-1784157020897-WhatsApp-Image-2026-07-15-at-15.41.32.jpeg?alt=media&token=e2a09678-64b2-4995-8fb5-f31ef69cec0b',
    description:
      'Pastel com massa leve e crocante, recheado com chocolate ao leite, creme branco e wafer crocante.',
  },
  {
    id: 'pastel-pizza',
    name: 'Pastel Pizza',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-14-1784157014140-WhatsApp-Image-2026-07-15-at-15.41.31-1-.jpeg?alt=media&token=1416d328-0f46-4d87-9e8a-022ac9b52b55',
    description:
      'Pastel de pizza com massa leve, sequinha e crocante, recheado com presunto e mussarela ralados, orégano e tomate.',
  },
  {
    id: 'salsicha',
    name: 'Salsicha',
    category: 'Salgados fritos',
    price: 7.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-23-1784157020196-WhatsApp-Image-2026-07-15-at-15.41.32-5-.jpeg?alt=media&token=f8e28817-ccc6-4c43-b4bf-425ec650c2ec',
    description:
      'Empanado com massa macia e dourada envolvendo salsicha suculenta. Crocante por fora e macio por dentro.',
  },
  {
    id: 'pastel-carne-e-queijo',
    name: 'Pastel Carne e Queijo',
    category: 'Salgados fritos',
    price: 10.5,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-18-1784157016785-WhatsApp-Image-2026-07-15-at-15.41.31.jpeg?alt=media&token=f4235eab-ed66-44eb-b4b0-181d98f24a10',
    description:
      'Pastel de carne com queijo, preparado com massa leve e sequinha, carne bovina temperada e queijo derretido.',
  },
  {
    id: 'croquete',
    name: 'Croquete',
    category: 'Salgados fritos',
    price: 7.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-22-1784157019544-WhatsApp-Image-2026-07-15-at-15.41.32-4-.jpeg?alt=media&token=692fd2f5-dd6b-49fd-9d50-a2f729546255',
    description:
      'Croquete crocante por fora e macio por dentro, feito com carne de panela e mandioca cozidas com tempero da casa.',
  },
  {
    id: 'coxinha-de-frango-com-catupiry',
    name: 'Coxinha de frango com catupiry',
    category: 'Salgados fritos',
    price: 9.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-20-1784157018195-WhatsApp-Image-2026-07-15-at-15.41.32-2-.jpeg?alt=media&token=672477d2-2a5c-4d5b-8fc9-6c35686cddce',
    description:
      'Coxinha de massa macia e dourada, recheada com frango desfiado temperado e requeijão cremoso Aviação.',
  },
  {
    id: 'coxinha-frango',
    name: 'Coxinha Frango',
    category: 'Salgados fritos',
    price: 8.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-26-1784157022296-WhatsApp-Image-2026-07-15-at-15.41.33.jpeg?alt=media&token=fd25969c-9772-48c1-ad56-58831b0331cc',
    description:
      'Coxinha de frango preparada com massa macia e dourada, recheada com frango desfiado bem temperado.',
  },
  {
    id: 'pastel-suflair',
    name: 'Pastel Suflair',
    category: 'Salgados fritos',
    price: 13.5,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-17-1784157016116-WhatsApp-Image-2026-07-15-at-15.41.31-4-.jpeg?alt=media&token=65e9fc46-9fc7-491b-9fc2-ffd5b743d98e',
    description:
      'Pastel de Suflair com massa leve e crocante, recheado com chocolate aerado que derrete na boca.',
  },
  {
    id: 'esfirra-carne',
    name: 'Esfirra Carne',
    category: 'Salgados assados',
    price: 8.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-06-1784157007882-WhatsApp-Image-2026-07-15-at-15.41.29-5-.jpeg?alt=media&token=e9f76297-3ad8-438b-ab82-fad9ddb26e67',
    description:
      'Esfirra de massa macia e fofinha, recheada com carne bovina bem temperada e ingredientes selecionados.',
  },
  {
    id: 'esfirra-frango-catupiry',
    name: 'Esfirra Frango Catupiry',
    category: 'Salgados assados',
    price: 8.0,
    hasLoyaltyPoints: true,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2Fimport-lileamar-13-1784157013471-WhatsApp-Image-2026-07-15-at-15.41.30.jpeg?alt=media&token=cc88f9b7-15cd-486e-8751-0fa93fbc653d',
    description:
      'Massa macia e dourada, recheada com frango desfiado bem temperado e cremosidade do catupiry.',
  },
  {
    id: 'fanta-uva-600ml',
    name: 'Fanta uva 600ml',
    category: 'Bebidas',
    price: 8.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790860786327_image.jpg?alt=media&token=11525f63-5d68-4bd2-b22e-4852f70878ec',
    description: 'Fanta Uva garrafa 600ml.',
  },
  {
    id: 'guarana-antartica-zero-pet-200ml',
    name: 'Guaraná antartica zero pet 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693420793_image.png?alt=media&token=8900f133-6ad8-45a2-833d-11a7ed7c2788',
    description: 'Guaraná Antarctica Zero açúcar PET 200ml.',
  },
  {
    id: 'del-vale-laranja-200ml',
    name: 'Del Vale laranja 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790860899445_image.jpg?alt=media&token=71dce672-8dfe-4353-afdd-869cdc231d27',
    description: 'Del Valle Frut sabor laranja 200ml.',
  },
  {
    id: 'tampico-frutas-citricas-250-ml',
    name: 'Tampico frutas cítricas 250 ml',
    category: 'Bebidas',
    price: 4.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1789497470816_image.jpg?alt=media&token=a239f1ea-af1b-4f58-8618-524d82466fd2',
    description: 'Tampico frutas cítricas 250ml.',
  },
  {
    id: 'fanta-maracuja-lata-350ml',
    name: 'Fanta maracujá lata 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785846400190_image.png?alt=media&token=a22071c6-1473-4d22-bb23-f04e1b29f1b0',
    description: 'Fanta Maracujá lata 350ml.',
  },
  {
    id: 'del-valle-pessego-lata',
    name: 'Del Valle Pêssego Lata',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790875593861_nectar%20pessego.jpg?alt=media&token=3af24010-5854-41c7-8197-a684872f264c',
    description: 'Néctar Del Valle sabor pêssego em lata.',
  },
  {
    id: 'guarana-antarctica-pet-2l',
    name: 'GUARANA  ANTARCTICA PET 2L',
    category: 'Bebidas',
    price: 14.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465236310_Guarana%202litrod.jpg?alt=media&token=3e7471a5-98df-43ca-bffa-98104702b3ff',
    description: 'Guaraná Antarctica PET 2 litros.',
  },
  {
    id: 'guarana-antartica-lata-zero-350ml',
    name: 'Guaraná antartica lata zero 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785694127071_image.png?alt=media&token=4ec0de90-ee69-4cae-bcee-71035196041e',
    description: 'Guaraná Antarctica Zero lata 350ml.',
  },
  {
    id: 'agua-mineral-com-gas-500ml',
    name: 'Água mineral com gás 500ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785845978178_image.png?alt=media&token=e8fa9bd1-a347-4cc0-9e61-9a5d95137eb0',
    description: 'Água mineral com gás 500ml.',
  },
  {
    id: 'coca-cola-pet-200ml',
    name: 'Coca cola pet 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693170183_image.png?alt=media&token=c72560d0-ee45-4b8b-8e09-0d93e312d843',
    description: 'Coca-Cola PET 200ml.',
  },
  {
    id: 'del-valle-uva-lata',
    name: 'Del Valle Uva Lata',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790875488612_nectar%20uva.jpg?alt=media&token=f1e8f095-8006-4732-a7e2-39b0e9245d47',
    description: 'Néctar Del Valle sabor uva em lata.',
  },
  {
    id: 'agua-saborizada-maracuja-510ml',
    name: 'Água saborizada maracujá 510ml',
    category: 'Bebidas',
    price: 5.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785846283244_image.png?alt=media&token=acef5903-45ff-47f1-9e27-8ec7875034cc',
    description: 'Água saborizada maracujá 510ml.',
  },
  {
    id: 'guarana-antartica-lata-350ml',
    name: 'Guaraná antartica lata 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785694061454_image.png?alt=media&token=8c012b02-7a38-4136-aedd-af53d99a1759',
    description: 'Guaraná Antarctica lata 350ml.',
  },
  {
    id: 'suco-natural-de-laranja-500ml',
    name: 'Suco natural de laranja 500ml',
    category: 'Bebidas',
    price: 10.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785848322311_image.png?alt=media&token=6efc6e34-0645-4403-a6c5-3ea510a77de1',
    description: 'Suco natural de laranja 500ml.',
  },
  {
    id: 'sukita-laranja-200ml',
    name: 'Sukita laranja 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693604444_image.png?alt=media&token=9472d851-0fef-4642-8030-faf536460a0f',
    description: 'Sukita Laranja PET 200ml.',
  },
  {
    id: 'sprite-lata-350ml',
    name: 'Sprite lata 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785690960938_image.png?alt=media&token=4aa82921-53d2-418f-95d0-5cf21441cb4c',
    description: 'Sprite lata 350ml.',
  },
  {
    id: 'kapo-sabor-morango-200ml',
    name: 'kapo sabor morango 200ml',
    category: 'Bebidas',
    price: 4.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1787186768296_image.jpg?alt=media&token=5f5013e5-9ed4-4a17-afa6-6668d64a05a7',
    description: 'Kapo sabor morango 200ml.',
  },
  {
    id: 'del-vale-uva-pet-200-ml',
    name: 'Del vale uva pet 200 ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790862813345_image.jpg?alt=media&token=e4219f29-09b7-4de2-85a2-88f9ab630e1a',
    description: 'Del Valle uva PET 200ml.',
  },
  {
    id: 'fanta-guarana-lata-350ml',
    name: 'Fanta guaraná lata 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785691115777_image.png?alt=media&token=f92a559c-0aaf-43f0-96f6-8d41dd3171ea',
    description: 'Fanta Guaraná lata 350ml.',
  },
  {
    id: 'fanta-laranja-pet-200ml',
    name: 'Fanta laranja pet 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693286084_image.png?alt=media&token=5fd0e844-bda4-4d14-8232-cd25b5bb244d',
    description: 'Fanta Laranja PET 200ml.',
  },
  {
    id: 'coca-cola-zero-600ml',
    name: 'Coca cola zero 600ml',
    category: 'Bebidas',
    price: 8.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785757424174_image.png?alt=media&token=b2f6eff3-1cbd-431d-817b-c590a672ea4f',
    description: 'Coca-Cola Zero 600ml.',
  },
  {
    id: 'coca-cola-2litros',
    name: 'Coca cola 2Litros',
    category: 'Bebidas',
    price: 14.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785692950837_image.png?alt=media&token=203bcc42-48a5-414f-b708-8ed6229258bc',
    description: 'Coca-Cola PET 2 litros.',
  },
  {
    id: 'guarana-antartica-pet-200ml',
    name: 'Guaraná antartica pet 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693345003_image.png?alt=media&token=079851b0-e251-4b0b-8ffc-3acbe39c273a',
    description: 'Guaraná Antarctica PET 200ml.',
  },
  {
    id: 'del-valle-manga-lata',
    name: 'Del Valle Manga Lata',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790875529327_nectar%20manga.jpg?alt=media&token=6a996486-0912-4f40-a032-78f8083b9f1a',
    description: 'Néctar Del Valle sabor manga em lata.',
  },
  {
    id: 'pepsi-zero-lata-350ml',
    name: 'PEPSI ZERO LATA 350ML',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465280617_pepsi%20black%20lt.jpg?alt=media&token=afb58af0-3c0d-437e-b157-7bf17cfe07a9',
    description: 'Pepsi Black lata 350ml.',
  },
  {
    id: 'coca-cola-cafe-lata-220ml',
    name: 'Coca cola café lata 220ml',
    category: 'Bebidas',
    price: 4.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785690650870_image.png?alt=media&token=9be5c9fa-e4f6-4674-a29a-de07e20baec5',
    description: 'Coca-Cola Café Espresso lata 220ml.',
  },
  {
    id: 'fanta-uva-lata-350ml',
    name: 'Fanta uva lata 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790858713459_image.jpg?alt=media&token=7346b8b7-fcf0-4d72-8c53-753507c46fe3',
    description: 'Fanta Uva lata 350ml.',
  },
  {
    id: 'del-vale-uva-450ml',
    name: 'Del Vale uva 450ml',
    category: 'Bebidas',
    price: 5.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790864594182_image.jpg?alt=media&token=044a5c9c-fee4-42f1-a16b-bfb58e10ed9d',
    description: 'Del Valle uva 450ml.',
  },
  {
    id: 'coca-cola-600-ml',
    name: 'Coca cola 600 ml',
    category: 'Bebidas',
    price: 8.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785692712627_image.png?alt=media&token=81875a79-e1ac-4a62-bfc9-79e88ff6ce51',
    description: 'Coca-Cola garrafa 600ml.',
  },
  {
    id: 'coca-cola-220ml',
    name: 'Coca cola  220ml',
    category: 'Bebidas',
    price: 4.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790875686201_mini%20lt.jpg?alt=media&token=20eb6501-e112-4b0c-b471-f7fecd288a20',
    description: 'Coca-Cola mini lata 220ml.',
  },
  {
    id: 'coca-cola-zero-lata-220ml',
    name: 'Coca cola zero lata 220ml',
    category: 'Bebidas',
    price: 4.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785690502490_image.png?alt=media&token=052bb8a5-f972-4ccb-809a-846e1bb40073',
    description: 'Coca-Cola Zero mini lata 220ml.',
  },
  {
    id: 'coca-cola-lata-350ml',
    name: 'Coca cola lata 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785690894986_image.png?alt=media&token=0e1fa5be-57ae-4727-80bf-de94e0909e20',
    description: 'Coca-Cola lata 350ml.',
  },
  {
    id: 'sukita-1-litro',
    name: 'Sukita 1 Litro',
    category: 'Bebidas',
    price: 7.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785694469295_image.png?alt=media&token=a7eae604-4bb1-46f1-a9cd-65f03696dd40',
    description: 'Sukita PET 1 litro.',
  },
  {
    id: 'agua-mineral-sem-gas-500ml',
    name: 'Água mineral sem gás 500ml',
    category: 'Bebidas',
    price: 3.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785845918727_image.png?alt=media&token=6ebf580a-26ff-4cb6-92b2-e4714ba90acf',
    description: 'Água mineral sem gás 500ml.',
  },
  {
    id: 'pepsi-1-litro',
    name: 'Pepsi 1 Litro',
    category: 'Bebidas',
    price: 7.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785694421545_image.png?alt=media&token=02a517a2-3394-4265-bff6-21ab92e06880',
    description: 'Pepsi PET 1 litro.',
  },
  {
    id: 'soda-limonada-pet-200ml',
    name: 'Soda limonada pet 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693667306_image.png?alt=media&token=382ee4a4-c39e-4a19-90c3-e4a6a62680f6',
    description: 'Soda Limonada PET 200ml.',
  },
  {
    id: 'fanta-laranja-pet-600ml',
    name: 'FANTA LARANJA PET 600ML',
    category: 'Bebidas',
    price: 8.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1794402359662_WhatsApp%20Image%202026-11-11%20at%2010.03.36.jpg?alt=media&token=2672fc20-8ada-4df8-b0c6-812a88d524e0',
    description: 'Fanta Laranja garrafa PET 600ml.',
  },
  {
    id: 'del-valle-maracuja-lata',
    name: 'Del Valle Maracujá Lata',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790875556980_nectar%20maracuja.jpg?alt=media&token=f9f575fb-6bbf-4f56-a9a6-4a3c04b01cc0',
    description: 'Néctar Del Valle sabor maracujá em lata.',
  },
  {
    id: 'guarana-antartica-zero-1litro',
    name: 'Guaraná antartica zero 1Litro',
    category: 'Bebidas',
    price: 7.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785694358333_image.png?alt=media&token=a611e0de-ad02-435e-b36d-681afbee2204',
    description: 'Guaraná Antarctica Zero 1 litro.',
  },
  {
    id: 'fanta-laranja-2-litros',
    name: 'Fanta Laranja 2 Litros',
    category: 'Bebidas',
    price: 11.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693093121_image.png?alt=media&token=9c8def63-18df-431c-a5b6-5e874d08a490',
    description: 'Fanta Laranja PET 2 litros.',
  },
  {
    id: 'kapo-sabor-uva-200ml',
    name: 'Kapo sabor uva 200ml',
    category: 'Bebidas',
    price: 4.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1787164385633_image.jpg?alt=media&token=02436bff-de55-4c92-af86-ba6e7d97e753',
    description: 'Kapo sabor uva 200ml.',
  },
  {
    id: 'sprite-2litros',
    name: 'Sprite 2Litros',
    category: 'Bebidas',
    price: 11.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693037200_image.png?alt=media&token=2bb23c23-f842-4476-86c4-48c64922d469',
    description: 'Sprite limão PET 2 litros.',
  },
  {
    id: 'sprite-600ml',
    name: 'Sprite 600ml',
    category: 'Bebidas',
    price: 8.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790862539769_image.jpg?alt=media&token=17e9fa63-cc6d-4f74-bced-c2c31a9ef6be',
    description: 'Sprite garrafa 600ml.',
  },
  {
    id: 'tampico-frutas-citricas-450-ml',
    name: 'Tampico frutas cítricas 450 ml',
    category: 'Bebidas',
    price: 5.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1789497397622_image.jpg?alt=media&token=75fb5866-0565-4526-b99a-91cf165ababa',
    description: 'Tampico frutas cítricas 450ml.',
  },
  {
    id: 'agua-saborizada-limao-510ml',
    name: 'Água saborizada limão 510ml',
    category: 'Bebidas',
    price: 5.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785846222316_image.png?alt=media&token=72e1af3c-fb0c-46f3-aaf0-6125e979c559',
    description: 'Água saborizada limão 510ml.',
  },
  {
    id: 'guarana-antartica-1-litro',
    name: 'Guaraná antartica 1 Litro',
    category: 'Bebidas',
    price: 7.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785694251510_image.png?alt=media&token=87a5a2f8-209d-4cce-b2e1-0f0b6fc8f978',
    description: 'Guaraná Antarctica 1 litro.',
  },
  {
    id: 'pepsi-black-350ml',
    name: 'Pepsi black 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785694191099_image.png?alt=media&token=59b2cbf7-875b-4879-b61a-eb91d673d3c7',
    description: 'Pepsi Black lata 350ml.',
  },
  {
    id: 'coca-cola-pet-zero-200ml',
    name: 'Coca cola pet zero 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693224822_image.png?alt=media&token=6e776076-2e16-4084-893f-2421c72de792',
    description: 'Coca-Cola Zero PET 200ml.',
  },
  {
    id: 'del-vale-laranja-450ml',
    name: 'Del Vale laranja 450ml',
    category: 'Bebidas',
    price: 5.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1790861812046_image.jpg?alt=media&token=c441802c-67fa-4544-b939-9e7739c12eba',
    description: 'Del Valle Frut laranja 450ml.',
  },
  {
    id: 'coca-cola-lata-zero-350ml',
    name: 'Coca cola lata zero 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785690801940_image.png?alt=media&token=11f45586-3179-4c5d-a531-e826aea92a2d',
    description: 'Coca-Cola Zero lata 350ml.',
  },
  {
    id: 'sukita-uva-pet-200ml',
    name: 'Sukita uva pet 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693508284_image.png?alt=media&token=2e6e4239-550e-4a50-8dca-9995d9fd8688',
    description: 'Sukita Uva PET 200ml.',
  },
  {
    id: 'pepsi-black-pet-200ml',
    name: 'Pepsi black pet 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693920563_image.png?alt=media&token=98a51c4d-6fde-46a4-afe6-790b805d9b36',
    description: 'Pepsi Black PET 200ml.',
  },
  {
    id: 'fanta-laranja-350ml',
    name: 'Fanta Laranja 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785691066657_image.png?alt=media&token=c7149046-6479-4843-ae0a-ef3f93396fb6',
    description: 'Fanta Laranja lata 350ml.',
  },
  {
    id: 'sprite-lemon-fresh-510ml',
    name: 'Sprite lemon fresh 510ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785692838975_image.png?alt=media&token=a6d4eee3-2166-4a58-a1f2-8e361507dfea',
    description: 'Sprite Lemon Fresh 510ml.',
  },
  {
    id: 'schweppes-lata-350ml',
    name: 'Schweppes lata 350ml',
    category: 'Bebidas',
    price: 6.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785692640129_image.png?alt=media&token=e3f8d651-1d4d-4502-b047-d8479a34d433',
    description: 'Schweppes Citrus lata 350ml.',
  },
  {
    id: 'pepsi-pet-200ml',
    name: 'Pepsi pet 200ml',
    category: 'Bebidas',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785693793584_image.png?alt=media&token=768ed465-72f3-4bae-a7e2-732648006db6',
    description: 'Pepsi PET 200ml.',
  },
  {
    id: 'coca-cola-zero-2litros',
    name: 'Coca cola zero 2Litros',
    category: 'Bebidas',
    price: 13.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1785692901755_image.png?alt=media&token=5fc3c9d1-3298-4608-89e2-ff75f3edd00a',
    description: 'Coca-Cola Zero PET 2 litros.',
  },
  {
    id: 'choc-lacta-bombom-ouro-branco',
    name: 'CHOC.LACTA BOMBOM OURO BRANCO',
    category: 'Doces',
    price: 2.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465368760_ouro%20branco.jpg?alt=media&token=91e9b55c-a4c9-4f4a-81ca-1fe4496d9921',
    description: 'Bombom Ouro Branco unidade.',
  },
  {
    id: 'chicle-adams-trident-menta',
    name: 'CHICLE ADAMS TRIDENT MENTA',
    category: 'Doces',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465439985_trident%20menta.jpg?alt=media&token=d19c04bf-c6c5-45dc-85e2-a4080cfb7e0a',
    description: 'Chiclete Trident Menta.',
  },
  {
    id: 'chicle-adams-bubbaloo-tutti-fruti',
    name: 'CHICLE ADAMS BUBBALOO TUTTI FRUTI',
    category: 'Doces',
    price: 0.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465527884_bubbaloo%20rosa.jpg?alt=media&token=c613a75c-1cba-4c20-a232-707aae26240d',
    description: 'Chiclete Bubbaloo Tutti-Frutti.',
  },
  {
    id: 'chicle-adams-bubbaloo-morango',
    name: 'CHICLE ADAMS BUBBALOO MORANGO',
    category: 'Doces',
    price: 0.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465577042_bubbaloo%20morango.jpg?alt=media&token=833a9059-6072-4e13-b007-14f438f3cd23',
    description: 'Chiclete Bubbaloo Morango.',
  },
  {
    id: 'choc-lacta-bombom-sonho-de-valsa',
    name: 'CHOC.LACTA BOMBOM SONHO DE VALSA',
    category: 'Doces',
    price: 2.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465627112_sonho%20valsa.jpg?alt=media&token=60475c4c-edf9-43b2-850e-0b73acd45d72',
    description: 'Bombom Sonho de Valsa unidade.',
  },
  {
    id: 'drops-adams-halls-cereja',
    name: 'DROPS ADAMS HALLS CEREJA',
    category: 'Doces',
    price: 3.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465667005_halls%20cereja.jpg?alt=media&token=310306ce-1410-4378-b94d-1509bd80cb1d',
    description: 'Halls sabor Cereja.',
  },
  {
    id: 'chicle-adams-trident-hortela',
    name: 'CHICLE ADAMS TRIDENT HORTELA',
    category: 'Doces',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465734025_trident%20hortela.jpg?alt=media&token=770f61b5-0e73-4b5c-8d6b-22256d9bf926',
    description: 'Trident Hortelã.',
  },
  {
    id: 'trento-choc-branco',
    name: 'TRENTO CHOC.BRANCO',
    category: 'Doces',
    price: 4.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791465811908_trento%20branco.jpg?alt=media&token=6b3802cc-c4a9-4d0a-a16a-dd3d3ebb2a38',
    description: 'Chocolate Trento Branco-Dark.',
  },
  {
    id: 'trento-dark',
    name: 'TRENTO DARK',
    category: 'Doces',
    price: 4.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791466018619_trento%20dark.jpg?alt=media&token=67f30e61-d00b-4512-9509-183b9b2463e9',
    description: 'Chocolate Trento Dark.',
  },
  {
    id: 'trento-avela',
    name: 'TRENTO AVELA',
    category: 'Doces',
    price: 4.0,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791466068528_trento%20avela.jpg?alt=media&token=d448a472-d800-4e46-8602-6f2be6e2146f',
    description: 'Chocolate Trento Avelã.',
  },
  {
    id: 'chicle-trident-morango',
    name: 'CHICLE TRIDENT MORANGO',
    category: 'Doces',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791466407221_trident%20morango.jpg?alt=media&token=f575ff5e-c2b5-4144-a46e-981aba0721e0',
    description: 'Chiclete Trident Morango.',
  },
  {
    id: 'chicle-trident-tuti-frutti',
    name: 'CHICLE TRIDENT TUTI FRUTTI',
    category: 'Doces',
    price: 3.5,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791466479762_trident%20rosa.jpg?alt=media&token=9aa08b86-20dc-46ce-a884-f028850b3ec4',
    description: 'Chiclete Trident Tutti-Frutti.',
  },
  {
    id: 'bala-macia-erlan-sortida',
    name: 'BALA  MACIA ERLAN SORTIDA',
    category: 'Doces',
    price: 0.2,
    hasLoyaltyPoints: false,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/salgadinhos-lileamar.firebasestorage.app/o/cardapio%2F1791466563026_bala%20erlan.jpg?alt=media&token=442eb55e-37df-4dd9-9d83-e232d2bf6e1e',
    description: 'Bala macia sortida (unidade).',
  },
];

export const CATALOG_PRODUCTS: Product[] = RAW_PRODUCTS.map((item) => {
  const cat = CATEGORY_MAP[item.category] ?? { id: 'bebidas', label: item.category };
  return {
    id: item.id,
    name: normalizeProductName(item.name),
    rawName: item.name,
    categoryId: cat.id,
    categoryLabel: cat.label,
    price: item.price,
    description: item.description,
    imageUrl: item.imageUrl,
    hasLoyaltyPoints: item.hasLoyaltyPoints,
    homeSections: HOME_SECTION_MAP[item.id],
    available: true,
  };
});
