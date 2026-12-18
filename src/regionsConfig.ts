export const MAX_LISTING_IMAGES = 5;

export interface RegionItem {
  id: string;
  nameUz: string;
  districts: string[];
}

export const UZBEKISTAN_REGIONS: RegionItem[] = [
  {
    id: 'andijon',
    nameUz: 'Andijon viloyati',
    districts: [
      'Andijon shahri', 'Asaka', 'Baliqchi', 'Bo‘ston', 'Buloqboshi',
      'Izboskan', 'Jalaquduq', 'Marhamat', 'Oltinko‘l', 'Paxtaobod',
      'Qo‘rg‘ontepa', 'Shahrixon', 'Ulug‘nor', 'Xo‘jaobod', 'Xonobod shahri',
    ],
  },
  {
    id: 'toshkent_sh',
    nameUz: 'Toshkent shahri',
    districts: [
      'Bektemir', 'Chilonzor', 'Mirzo Ulug‘bek', 'Mirobod', 'Olmazor',
      'Sergeli', 'Shayxontohur', 'Uchtepa', 'Yakkasaroy', 'Yangihayot',
      'Yashnobod', 'Yunusobod',
    ],
  },
  {
    id: 'buxoro',
    nameUz: 'Buxoro viloyati',
    districts: [
      'Buxoro shahri', 'G‘ijduvon', 'Jondor', 'Kogon', 'Olot',
      'Peshku', 'Qorako‘l', 'Qorovulbozor', 'Romitan', 'Shofirkon', 'Vobkent',
    ],
  },
  {
    id: 'fargona',
    nameUz: 'Farg‘ona viloyati',
    districts: [
      'Farg‘ona shahri', 'Qo‘qon shahri', 'Marg‘ilon shahri', 'Beshariq',
      'Bog‘dod', 'Buvayda', 'Dang‘ara', 'Furqat', 'Oltiariq', 'Qo‘shtepa',
      'Quva', 'Rishton', 'So‘x', 'Toshloq', 'Uchko‘prik', 'Yozyovon',
    ],
  },
  {
    id: 'namangan',
    nameUz: 'Namangan viloyati',
    districts: [
      'Namangan shahri', 'Chortoq', 'Chust', 'Kosonsoy', 'Mingbuloq',
      'Norin', 'Pop', 'To‘raqo‘rg‘on', 'Uchqo‘rg‘on', 'Uychi', 'Yangiqo‘rg‘on',
    ],
  },
  {
    id: 'samarqand',
    nameUz: 'Samarqand viloyati',
    districts: [
      'Samarqand shahri', 'Bulung‘ur', 'Ishtixon', 'Jomboy', 'Kattaqo‘rg‘on',
      'Narpay', 'Nurobod', 'Oqdaryo', 'Pastdarg‘om', 'Paxtachi', 'Payariq',
      'Qo‘shrabot', 'Toyloq', 'Urgut',
    ],
  },
];

export type GiftOptionKey = 'single_post' | 'single_ad' | '1w' | '1m' | '3m' | '1y';

export interface GiftOption {
  id: GiftOptionKey;
  titleUz: string;
  priceUzs: number;
  descUz: string;
}

export const GIFT_OPTIONS: GiftOption[] = [
  { id: 'single_post', titleUz: '1 martalik e’lon', priceUzs: 5000, descUz: 'Bitta e’lonni joylashtirish imkoniyati' },
  { id: 'single_ad', titleUz: '1 martalik reklama', priceUzs: 15000, descUz: '24/7 umumiy lentada bitta reklama' },
  { id: '1w', titleUz: '1 haftalik tarif', priceUzs: 35000, descUz: '7 kunlik faol sotuvchi/usta tarifi' },
  { id: '1m', titleUz: '1 oylik tarif', priceUzs: 99000, descUz: '30 kunlik to‘liq do‘kon/tarif' },
  { id: '3m', titleUz: '3 oylik tarif', priceUzs: 249000, descUz: '90 kunlik biznes tarifi' },
  { id: '1y', titleUz: '1 yillik tarif', priceUzs: 790000, descUz: '365 kunlik VIP brend tarifi' },
];

export const FORM_MESSAGES = {
  requiredField: 'Iltimos, e’lonni joylashdan oldin ushbu muhim maydonni to‘ldiring.',
  optionalField: 'Ixtiyoriy (to‘ldirmasangiz ham bo‘ladi)',
  maxImagesReached: 'Har bir e’londa ko‘pi bilan 5 ta rasm qo‘yish mumkin.',
};
