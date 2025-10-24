export interface Product {
  id?: number;         // Opcional (gerado pelo backend)
  name: string;        // Nome do produto
  price: number;       // Preço (ex: 10.99)
  description?: string; // Descrição opcional
  imageUrl: string;    // URL da imagem (ex: 'assets/produto.jpg')
  merchantId?: number; // ID do lojista (vindo do backend)
}
