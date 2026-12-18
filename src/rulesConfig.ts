export type UserRoleKey = 'ordinary' | 'seller' | 'dealer' | 'brand';

export interface RoleRule {
  id: UserRoleKey;
  titleUz: string;
  shortDesc: string;
  whoCanJoin: string;
  unlockedFeatures: string[];
  lockedFeatures: string[];
  canUse24x7Ad: boolean;
  uniqueDisplayName: boolean;
}

export const ROLE_RULES: Record<UserRoleKey, RoleRule> = {
  ordinary: {
    id: 'ordinary',
    titleUz: 'Oddiy foydalanuvchi',
    shortDesc: 'Mahsulot va ustalarni ko‘rish, saqlash, chat va oddiy e’lonlar.',
    whoCanJoin: 'Barcha jismoniy shaxslar uchun ochiq.',
    unlockedFeatures: ['Katalog ko‘rish', 'Saqlanganlar', 'Chat', '24/7 umumiy reklama'],
    lockedFeatures: ['Do‘kon vitrinasi', 'Dilerlik ombori', 'Filiallar tarmog‘i'],
    canUse24x7Ad: true,
    uniqueDisplayName: false,
  },
  seller: {
    id: 'seller',
    titleUz: 'Do‘kon sotuvchisi',
    shortDesc: 'Shaxsiy do‘kon sahifasi, mahsulotlar va narxlar boshqaruvi.',
    whoCanJoin: 'Jismoniy do‘koni yoki savdo nuqtasi bor sotuvchilar.',
    unlockedFeatures: ['Do‘kon vitrinasi', 'Narxlar ro‘yxati', 'Buyurtma so‘rovlari', '24/7 umumiy reklama'],
    lockedFeatures: ['Rasmiy brend tarmog‘i'],
    canUse24x7Ad: true,
    uniqueDisplayName: false,
  },
  dealer: {
    id: 'dealer',
    titleUz: 'Rasmiy Diler',
    shortDesc: 'Brend mahsulotlarini rasmiy sotish va ombor/filial ko‘rsatish.',
    whoCanJoin: 'Ishlab chiqaruvchi yoki brend bilan shartnomasi bor dilerlar.',
    unlockedFeatures: ['Dilerlik maqomi', 'Ombor va hududlar', '24/7 umumiy reklama'],
    lockedFeatures: ['Asosiy brend egaligi'],
    canUse24x7Ad: true,
    uniqueDisplayName: false,
  },
  brand: {
    id: 'brand',
    titleUz: 'Asosiy Brend / Jamoa',
    shortDesc: 'Takrorlanmas brend nomi, barcha filiallar va dilerlar boshqaruvi.',
    whoCanJoin: 'Rasmiy ro‘yxatdan o‘tgan brendlar va yirik ishlab chiqaruvchilar.',
    unlockedFeatures: ['Unikal brend nomi', 'Filiallar va dilerlar', 'Brend himoyasi', '24/7 umumiy reklama'],
    lockedFeatures: [],
    canUse24x7Ad: true,
    uniqueDisplayName: true,
  },
};

export const VERIFICATION_REQUIREMENTS = [
  'Telefon raqami va elektron pochta tasdiqlangan bo‘lishi kerak.',
  'Haqiqiy manzil (viloyat, tuman va mo‘ljal) kiritilgan bo‘lishi shart.',
  'Sotuvchi, Diler va Brend uchun faoliyat turi yoki mahsulotlar haqiqiyligi tekshiriladi.',
  'Shartlardan bittasi bajarilmasa, rasmiy galichka (tasdiqlash belgisi) berilmaydi.',
];

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase().replace(/^@+/, '').replace(/[^a-z0-9_]/g, '');
}

export function isUsernameUnique(candidate: string, existingUsernames: string[]): boolean {
  const clean = normalizeUsername(candidate);
  if (!clean) return false;
  return !existingUsernames.map(normalizeUsername).includes(clean);
}

export function canUseDisplayName(
  role: UserRoleKey,
  displayName: string,
  existingBrandNames: string[]
): boolean {
  const clean = displayName.trim().toLowerCase();
  if (!clean) return false;
  if (role === 'brand') {
    return !existingBrandNames.map((n) => n.trim().toLowerCase()).includes(clean);
  }
  return true;
}
