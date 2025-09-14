import { NextRequest, NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

let client;
let db;

async function connectToDatabase() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL);
    await client.connect();
    db = client.db('topifoodnow');
  }
  return db;
}

// Dados fictícios dos restaurantes de Vila Velha, ES
const fictitiousRestaurants = [
  {
    id: uuidv4(),
    name: "Cantina da Nonna",
    description: "Autêntica culinária italiana com receitas tradicionais da famiglia. Massas artesanais e molhos especiais.",
    category: "Italiana",
    subcategories: ["Massas", "Pizza", "Risotos"],
    rating: 4.8,
    reviewCount: 342,
    deliveryTime: "25-35 min",
    deliveryFee: 4.99,
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Henrique Moscoso, 127 - Centro, Vila Velha - ES",
    phone: "(27) 3229-4567",
    isOpen: true,
    popularDishes: ["Lasagna da Casa", "Spaghetti Carbonara", "Pizza Margherita"],
    priceRange: "$$",
    totalOrders: 2834
  },
  {
    id: uuidv4(),
    name: "Boteco do Caranguejo",
    description: "O melhor da culinária capixaba! Moquecas tradicionais e frutos do mar frescos direto da Praia da Costa.",
    category: "Frutos do Mar",
    subcategories: ["Moqueca", "Peixe", "Camarão"],
    rating: 4.9,
    reviewCount: 567,
    deliveryTime: "30-45 min",
    deliveryFee: 6.50,
    imageUrl: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Champagnat, 501 - Praia da Costa, Vila Velha - ES",
    phone: "(27) 3325-8901",
    isOpen: true,
    popularDishes: ["Moqueca Capixaba", "Casquinha de Siri", "Bobó de Camarão"],
    priceRange: "$$$",
    totalOrders: 3421
  },
  {
    id: uuidv4(),
    name: "Burger Station VV",
    description: "Hambúrgueres artesanais com ingredientes premium. A melhor burger experience de Vila Velha!",
    category: "Hamburgueria",
    subcategories: ["Hambúrguer", "Batata Frita", "Milkshake"],
    rating: 4.7,
    reviewCount: 891,
    deliveryTime: "20-30 min",
    deliveryFee: 3.99,
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Cachoeiro de Itapemirim, 89 - Glória, Vila Velha - ES",
    phone: "(27) 3228-3456",
    isOpen: true,
    popularDishes: ["Burger Station Classic", "Cheese Bacon", "Frango Crispy"],
    priceRange: "$$",
    totalOrders: 4567
  },
  {
    id: uuidv4(),
    name: "Sushi Zen",
    description: "Culinária japonesa contemporânea com peixes frescos e pratos autorais. Tradição e inovação em cada peça.",
    category: "Japonesa",
    subcategories: ["Sushi", "Sashimi", "Temaki"],
    rating: 4.6,
    reviewCount: 234,
    deliveryTime: "35-50 min",
    deliveryFee: 7.99,
    imageUrl: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Coronel Gomes Moreira, 445 - Centro, Vila Velha - ES",
    phone: "(27) 3327-2345",
    isOpen: true,
    popularDishes: ["Combinado Zen", "Hot Philadelphia", "Temaki de Salmão"],
    priceRange: "$$$",
    totalOrders: 1876
  },
  {
    id: uuidv4(),
    name: "Pizza do Bairro",
    description: "Pizzaria tradicional de Vila Velha há 20 anos. Receitas únicas e massa fermentada naturalmente por 24h.",
    category: "Pizza",
    subcategories: ["Pizza Salgada", "Pizza Doce", "Calzone"],
    rating: 4.5,
    reviewCount: 1203,
    deliveryTime: "25-40 min",
    deliveryFee: 2.99,
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Doutor Hugo Viola, 823 - Praia de Itapoã, Vila Velha - ES",
    phone: "(27) 3329-7890",
    isOpen: true,
    popularDishes: ["Pizza Capixaba", "Portuguesa Especial", "Chocolate com Morango"],
    priceRange: "$$",
    totalOrders: 5432
  },
  {
    id: uuidv4(),
    name: "Açaí da Praia",
    description: "O melhor açaí de Vila Velha! Polpa natural e acompanhamentos saudáveis. Ideal pós-treino!",
    category: "Açaí e Vitaminas",
    subcategories: ["Açaí", "Vitaminas", "Smoothies"],
    rating: 4.4,
    reviewCount: 445,
    deliveryTime: "15-25 min",
    deliveryFee: 2.50,
    imageUrl: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Aleixo Netto, 234 - Praia da Costa, Vila Velha - ES",
    phone: "(27) 3324-5678",
    isOpen: true,
    popularDishes: ["Açaí Completo", "Vitamina de Frutas Vermelhas", "Smoothie Detox"],
    priceRange: "$",
    totalOrders: 2987
  },
  {
    id: uuidv4(),
    name: "Churrascaria Gaúcha VV",
    description: "Tradição gaúcha no coração de Vila Velha. Carnes nobres no rodízio e pratos executivos.",
    category: "Churrascaria",
    subcategories: ["Rodízio", "Carnes", "Prato Executivo"],
    rating: 4.3,
    reviewCount: 678,
    deliveryTime: "40-55 min",
    deliveryFee: 8.99,
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Carlos Lindenberg, 1290 - Vila Velha, ES",
    phone: "(27) 3341-2345",
    isOpen: true,
    popularDishes: ["Picanha Grelhada", "Costelinha BBQ", "Filé à Parmegiana"],
    priceRange: "$$$",
    totalOrders: 1654
  },
  {
    id: uuidv4(),
    name: "Pastelaria do Centro",
    description: "Tradição familiar desde 1985. Pastéis crocantes e recheios generosos no centro de Vila Velha.",
    category: "Pastelaria",
    subcategories: ["Pastel", "Caldo de Cana", "Salgados"],
    rating: 4.2,
    reviewCount: 789,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    imageUrl: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Inácio Higino, 67 - Centro, Vila Velha - ES",
    phone: "(27) 3223-4567",
    isOpen: true,
    popularDishes: ["Pastel de Queijo", "Pastel de Camarão", "Caldo de Cana Natural"],
    priceRange: "$",
    totalOrders: 3876
  },
  {
    id: uuidv4(),
    name: "Sorveteria Gelato Bella",
    description: "Gelatos artesanais com sabores únicos. Tradição italiana com um toque tropical capixaba.",
    category: "Sorveteria",
    subcategories: ["Gelatos", "Sorvetes", "Picolés"],
    rating: 4.7,
    reviewCount: 356,
    deliveryTime: "15-25 min",
    deliveryFee: 3.50,
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Vinte e Dois de Abril, 156 - Centro, Vila Velha - ES",
    phone: "(27) 3326-7890",
    isOpen: true,
    popularDishes: ["Gelato de Pistache", "Sorvete de Cupuaçu", "Picolé Gourmet"],
    priceRange: "$$",
    totalOrders: 2134
  },
  {
    id: uuidv4(),
    name: "Lanchonete do Paulão",
    description: "Lanches tradicionais e sucos naturais. Um clássico de Vila Velha que conquistou gerações!",
    category: "Lanchonete",
    subcategories: ["Sanduíches", "Sucos", "Vitaminas"],
    rating: 4.1,
    reviewCount: 892,
    deliveryTime: "20-35 min",
    deliveryFee: 2.50,
    imageUrl: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Jerônimo Monteiro, 890 - Centro, Vila Velha - ES",
    phone: "(27) 3229-8901",
    isOpen: true,
    popularDishes: ["X-Tudo do Paulão", "Suco de Cajá", "Vitamina de Abacate"],
    priceRange: "$",
    totalOrders: 4321
  },
  {
    id: uuidv4(),
    name: "Restaurante Mineiro da Vovó",
    description: "Comida caseira mineira feita com carinho. Fogão à lenha e temperos da roça.",
    category: "Mineira",
    subcategories: ["Pratos Caseiros", "Doces", "Pão de Queijo"],
    rating: 4.6,
    reviewCount: 445,
    deliveryTime: "30-45 min",
    deliveryFee: 4.50,
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Santa Rosa, 445 - Paul, Vila Velha - ES",
    phone: "(27) 3340-1234",
    isOpen: true,
    popularDishes: ["Frango com Quiabo", "Feijão Tropeiro", "Pão de Queijo Fresquinho"],
    priceRange: "$$",
    totalOrders: 2567
  },
  {
    id: uuidv4(),
    name: "Taco Mexicano VV",
    description: "Sabores autênticos do México em Vila Velha. Ingredientes importados e receitas tradicionais.",
    category: "Mexicana",
    subcategories: ["Tacos", "Burritos", "Nachos"],
    rating: 4.4,
    reviewCount: 234,
    deliveryTime: "25-35 min",
    deliveryFee: 5.99,
    imageUrl: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Desembargador Ferreira Coelho, 678 - Vila Velha, ES",
    phone: "(27) 3335-6789",
    isOpen: true,
    popularDishes: ["Taco de Carnitas", "Burrito Supreme", "Nachos com Guacamole"],
    priceRange: "$$",
    totalOrders: 1789
  }
];

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const pathname = url.pathname.replace('/api', '');
    
    await connectToDatabase();
    
    if (pathname === '/restaurants') {
      const category = url.searchParams.get('category');
      const sortBy = url.searchParams.get('sort') || 'rating';
      
      let restaurants = [...fictitiousRestaurants];
      
      // Filter by category
      if (category && category !== 'all') {
        restaurants = restaurants.filter(r => 
          r.category.toLowerCase().includes(category.toLowerCase()) ||
          r.subcategories.some(sub => sub.toLowerCase().includes(category.toLowerCase()))
        );
      }
      
      // Sort restaurants
      switch (sortBy) {
        case 'rating':
          restaurants.sort((a, b) => b.rating - a.rating);
          break;
        case 'deliveryTime':
          restaurants.sort((a, b) => {
            const aTime = parseInt(a.deliveryTime.split('-')[0]);
            const bTime = parseInt(b.deliveryTime.split('-')[0]);
            return aTime - bTime;
          });
          break;
        case 'deliveryFee':
          restaurants.sort((a, b) => a.deliveryFee - b.deliveryFee);
          break;
        case 'orders':
          restaurants.sort((a, b) => b.totalOrders - a.totalOrders);
          break;
      }
      
      return NextResponse.json({ restaurants });
    }
    
    if (pathname === '/rankings') {
      const category = url.searchParams.get('category');
      let restaurants = [...fictitiousRestaurants];
      
      if (category && category !== 'all') {
        restaurants = restaurants.filter(r => 
          r.category.toLowerCase().includes(category.toLowerCase()) ||
          r.subcategories.some(sub => sub.toLowerCase().includes(category.toLowerCase()))
        );
      }
      
      const rankings = {
        topRated: restaurants.sort((a, b) => b.rating - a.rating).slice(0, 10),
        fastestDelivery: restaurants.sort((a, b) => {
          const aTime = parseInt(a.deliveryTime.split('-')[0]);
          const bTime = parseInt(b.deliveryTime.split('-')[0]);
          return aTime - bTime;
        }).slice(0, 10),
        bestValue: restaurants.sort((a, b) => a.deliveryFee - b.deliveryFee).slice(0, 10),
        mostPopular: restaurants.sort((a, b) => b.totalOrders - a.totalOrders).slice(0, 10)
      };
      
      return NextResponse.json(rankings);
    }
    
    if (pathname.startsWith('/restaurants/')) {
      const id = pathname.split('/')[2];
      const restaurant = fictitiousRestaurants.find(r => r.id === id);
      
      if (!restaurant) {
        return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
      }
      
      return NextResponse.json({ restaurant });
    }
    
    if (pathname === '/categories') {
      const categories = [...new Set(fictitiousRestaurants.map(r => r.category))];
      return NextResponse.json({ categories });
    }
    
    return NextResponse.json({ message: 'API endpoint not found' }, { status: 404 });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const url = new URL(request.url);
    const pathname = url.pathname.replace('/api', '');
    
    await connectToDatabase();
    
    if (pathname === '/reviews') {
      const body = await request.json();
      const { restaurantId, rating, comment, userName } = body;
      
      const review = {
        id: uuidv4(),
        restaurantId,
        rating: Number(rating),
        comment,
        userName,
        createdAt: new Date().toISOString()
      };
      
      // In a real implementation, save to database
      // For now, just return success
      return NextResponse.json({ success: true, review });
    }
    
    return NextResponse.json({ message: 'API endpoint not found' }, { status: 404 });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}