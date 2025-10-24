export interface Merchant {
  id?: number;
  name: string;
  email?: string | null;
  whatsapp: string;
  password?: string;
  storeName: string;
  storeDescription?: string;
  category: string;
}
