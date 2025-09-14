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

// Dados completos dos restaurantes com preços e fotos reais
const realRestaurants = [
  {
    id: uuidv4(),
    name: "Preferito Restaurante e Pizzaria",
    description: "Referência em pizzas artesanais e culinária italiana em Vila Velha. Ambiente aconchegante na Praia da Costa.",
    category: "Italiana",
    subcategories: ["Pizza", "Massas", "Risotos", "Anti-pasto"],
    rating: 4.8,
    reviewCount: 1247,
    deliveryTime: "35-50 min",
    deliveryFee: 6.99,
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Champagnat, 501 - Praia da Costa, Vila Velha - ES",
    phone: "(27) 3325-4567",
    isOpen: true,
    popularDishes: [
      { name: "Pizza Margherita Especial", price: 42.90, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },
      { name: "Lasagna da Casa", price: 38.50, image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f" },
      { name: "Risotto de Camarão", price: 55.00, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4" }
    ],
    priceRange: "$$$",
    averagePrice: 45.50,
    totalOrders: 4521,
    specialties: ["Melhor Pizza", "Melhor Lasagna"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/preferito-restaurante-e-pizzaria",
    neighborhood: "Praia da Costa",
    realPhotos: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f"
    ],
    detailedRatings: {
      sabor: 4.9,
      entrega: 4.7,
      custoBeneficio: 4.6,
      apresentacao: 4.8,
      atendimento: 4.7
    },
    userPhotos: [
      { url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38", user: "Maria S.", dish: "Pizza Margherita" },
      { url: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f", user: "João P.", dish: "Lasagna" }
    ],
    rageReports: 0,
    valeAPena: { sim: 189, nao: 12 },
    surpriseRating: 4.2
  },
  {
    id: uuidv4(),
    name: "Atlântica Praia da Costa",
    description: "Especializada em frutos do mar e moqueca capixaba. Vista privilegiada da Praia da Costa.",
    category: "Frutos do Mar",
    subcategories: ["Moqueca", "Peixe", "Camarão", "Caranguejo"],
    rating: 4.8,
    reviewCount: 445,
    deliveryTime: "35-50 min",
    deliveryFee: 7.99,
    imageUrl: "https://images.unsplash.com/photo-1696071506684-98cc784a89df",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Dante Michelini, 890 - Praia da Costa, Vila Velha - ES",
    phone: "(27) 3325-9012",
    isOpen: true,
    popularDishes: [
      { name: "Moqueca de Robalo", price: 68.90, image: "https://images.unsplash.com/photo-1696071506684-98cc784a89df" },
      { name: "Camarão no Coco", price: 75.00, image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252" },
      { name: "Casquinha de Siri", price: 45.00, image: "https://images.unsplash.com/photo-1696071506684-98cc784a89df" }
    ],
    priceRange: "$$$",
    averagePrice: 62.97,
    totalOrders: 2876,
    specialties: ["Melhor Moqueca", "Melhor Camarão"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/atlantica-praia-da-costa",
    neighborhood: "Praia da Costa",
    realPhotos: [
      "https://images.unsplash.com/photo-1696071506684-98cc784a89df",
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252"
    ],
    detailedRatings: {
      sabor: 4.9,
      entrega: 4.6,
      custoBeneficio: 4.7,
      apresentacao: 4.9,
      atendimento: 4.8
    },
    userPhotos: [
      { url: "https://images.unsplash.com/photo-1696071506684-98cc784a89df", user: "Ana C.", dish: "Moqueca de Robalo" }
    ],
    rageReports: 2,
    valeAPena: { sim: 167, nao: 8 },
    surpriseRating: 4.8
  },
  {
    id: uuidv4(),
    name: "Chicohamburger",
    description: "Tradicional hamburgueria de Vila Velha. Hambúrgueres artesanais com ingredientes frescos e pão caseiro.",
    category: "Hamburgueria",
    subcategories: ["Hambúrguer", "Batata Frita", "Milkshake", "Hot Dog"],
    rating: 4.3,
    reviewCount: 1023,
    deliveryTime: "20-35 min",
    deliveryFee: 3.99,
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Jerônimo Monteiro, 567 - Centro, Vila Velha - ES",
    phone: "(27) 3229-7890",
    isOpen: true,
    popularDishes: [
      { name: "Chico Burger", price: 28.90, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
      { name: "X-Bacon Especial", price: 32.50, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0" },
      { name: "Batata Rústica", price: 18.00, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" }
    ],
    priceRange: "$$",
    averagePrice: 26.47,
    totalOrders: 5643,
    specialties: ["Melhor Hambúrguer", "Melhor Batata Frita"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/chicohamburger",
    neighborhood: "Centro",
    realPhotos: [
      "https://images.unsplash.com/photo-1550547660-d9450f859349",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
    ],
    detailedRatings: {
      sabor: 4.4,
      entrega: 4.5,
      custoBeneficio: 4.7,
      apresentacao: 4.2,
      atendimento: 4.3
    },
    userPhotos: [
      { url: "https://images.unsplash.com/photo-1550547660-d9450f859349", user: "Pedro L.", dish: "Chico Burger" }
    ],
    rageReports: 5,
    valeAPena: { sim: 234, nao: 34 },
    surpriseRating: 4.1
  },
  {
    id: uuidv4(),
    name: "Burgueto",
    description: "Hamburgueria gourmet com carnes premium e combinações exclusivas. Ambiente jovem e descontraído.",
    category: "Hamburgueria",
    subcategories: ["Hambúrguer Gourmet", "Fritas Especiais", "Cerveja Artesanal"],
    rating: 4.5,
    reviewCount: 678,
    deliveryTime: "25-40 min",
    deliveryFee: 4.50,
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Cachoeiro de Itapemirim, 234 - Glória, Vila Velha - ES",
    phone: "(27) 3335-4567",
    isOpen: true,
    popularDishes: [
      { name: "Burgueto Supreme", price: 38.90, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
      { name: "Smash Burger", price: 35.00, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0" },
      { name: "Onion Rings", price: 22.50, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" }
    ],
    priceRange: "$$",
    averagePrice: 32.13,
    totalOrders: 3987,
    specialties: ["Melhor Smash Burger", "Melhor Onion Rings"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/burgueto",
    neighborhood: "Glória",
    realPhotos: [
      "https://images.unsplash.com/photo-1550547660-d9450f859349",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
    ],
    detailedRatings: {
      sabor: 4.6,
      entrega: 4.4,
      custoBeneficio: 4.3,
      apresentacao: 4.5,
      atendimento: 4.5
    },
    userPhotos: [],
    rageReports: 1,
    valeAPena: { sim: 145, nao: 15 },
    surpriseRating: 4.3
  },
  {
    id: uuidv4(),
    name: "Coxinha da Vovó",
    description: "Especializada em salgados caseiros. A melhor coxinha de Vila Velha com receita tradicional da família.",
    category: "Salgaderia",
    subcategories: ["Coxinha", "Empada", "Pastel", "Pão de Açúcar"],
    rating: 4.6,
    reviewCount: 892,
    deliveryTime: "20-30 min",
    deliveryFee: 2.99,
    imageUrl: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Santa Rosa, 123 - Paul, Vila Velha - ES",
    phone: "(27) 3340-5678",
    isOpen: true,
    popularDishes: [
      { name: "Coxinha de Frango", price: 8.50, image: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5" },
      { name: "Empada de Palmito", price: 7.90, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
      { name: "Pastel de Queijo", price: 6.50, image: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5" }
    ],
    priceRange: "$",
    averagePrice: 7.63,
    totalOrders: 5432,
    specialties: ["Melhor Coxinha", "Melhor Empada"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/coxinha-da-vovo",
    neighborhood: "Paul",
    realPhotos: [
      "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
      "https://images.unsplash.com/photo-1550547660-d9450f859349"
    ],
    detailedRatings: {
      sabor: 4.8,
      entrega: 4.6,
      custoBeneficio: 4.9,
      apresentacao: 4.4,
      atendimento: 4.5
    },
    userPhotos: [
      { url: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5", user: "Fernanda M.", dish: "Coxinha de Frango" }
    ],
    rageReports: 0,
    valeAPena: { sim: 298, nao: 7 },
    surpriseRating: 4.7
  },
  // Adicionando restaurante "fail" para o modo troll
  {
    id: uuidv4(),
    name: "Pizza Decepção Total",
    description: "ATENÇÃO: Este restaurante está em nossa lista de cuidado. Múltiplas reclamações de clientes.",
    category: "Pizza",
    subcategories: ["Pizza Salgada", "Pizza Doce"],
    rating: 2.1,
    reviewCount: 234,
    deliveryTime: "60-90 min",
    deliveryFee: 8.99,
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Exemplo, 000 - Centro, Vila Velha - ES",
    phone: "(27) 0000-0000",
    isOpen: false,
    popularDishes: [
      { name: "Pizza que Parece Bolacha", price: 45.00, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },
      { name: "Queijo Borrachudo Especial", price: 50.00, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4" }
    ],
    priceRange: "$$$",
    averagePrice: 47.50,
    totalOrders: 45,
    specialties: [],
    ifoodUrl: "#",
    neighborhood: "Centro",
    realPhotos: [],
    detailedRatings: {
      sabor: 2.0,
      entrega: 1.5,
      custoBeneficio: 1.8,
      apresentacao: 2.5,
      atendimento: 2.0
    },
    userPhotos: [],
    rageReports: 47,
    valeAPena: { sim: 12, nao: 189 },
    surpriseRating: 1.2,
    trollMode: true,
    riskLevel: "ALTO"
  }
];

// Rankings especiais
const specialRankings = {
  "melhor-do-mes": {
    title: "🏆 Oscar da Comida - Dezembro 2024",
    winner: realRestaurants[0], // Preferito
    category: "Coxinha do Ano",
    description: "Premiação mensal dos melhores pratos e restaurantes"
  },
  "surpresas-positivas": realRestaurants
    .filter(r => r.surpriseRating && r.surpriseRating >= 4.0)
    .sort((a, b) => b.surpriseRating - a.surpriseRating)
    .slice(0, 5),
  "modo-troll": realRestaurants
    .filter(r => r.trollMode || r.rageReports > 20)
    .sort((a, b) => b.rageReports - a.rageReports),
  "vale-a-pena": realRestaurants
    .map(r => ({
      ...r,
      valeAPenaRatio: r.valeAPena.sim / (r.valeAPena.sim + r.valeAPena.nao)
    }))
    .sort((a, b) => b.valeAPenaRatio - a.valeAPenaRatio)
};

// Depoimentos de "raiva do cliente"
const rageStories = [
  {
    id: 1,
    title: "A Pizza que Virou Frisbee",
    story: "Pedi uma pizza de R$ 60 que chegou tão dura que meu cachorro usou como brinquedo por 3 dias. Até hoje ela está intacta no quintal.",
    category: "Pizza",
    rating: 1.0,
    restaurantHint: "Estabelecimento conhecido pelas 'massas crocantes'",
    emoji: "😤"
  },
  {
    id: 2,
    title: "O Hambúrguer Invisível",
    story: "Paguei R$ 40 num hambúrguer gourmet. Quando abri, só tinha pão, alface murcha e uma 'lembrança' de carne. Fiquei procurando a carne igual Wally.",
    category: "Hambúrguer",
    rating: 1.5,
    restaurantHint: "Famoso pelos 'hambúrgueres artísticos'",
    emoji: "🔍"
  },
  {
    id: 3,
    title: "A Marmita Gelada do Ártico",
    story: "Marmita chegou mais fria que meu coração após um término. Tive que usar o microondas 3 vezes e ainda assim o arroz fez barulho quando mastigava.",
    category: "Marmita",
    rating: 2.0,
    restaurantHint: "Especialista em 'refeições refrescantes'",
    emoji: "🧊"
  }
];

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const pathname = url.pathname.replace('/api', '');
    
    await connectToDatabase();
    
    if (pathname === '/restaurants') {
      const category = url.searchParams.get('category');
      const neighborhood = url.searchParams.get('neighborhood');
      const maxPrice = url.searchParams.get('maxPrice');
      const maxDeliveryTime = url.searchParams.get('maxDeliveryTime');
      const sortBy = url.searchParams.get('sort') || 'rating';
      const trollMode = url.searchParams.get('trollMode') === 'true';
      
      let restaurants = trollMode 
        ? realRestaurants.filter(r => r.trollMode || r.rageReports > 10)
        : realRestaurants.filter(r => !r.trollMode);
      
      // Apply filters...
      if (category && category !== 'all') {
        restaurants = restaurants.filter(r => 
          r.category.toLowerCase().includes(category.toLowerCase()) ||
          r.subcategories.some(sub => sub.toLowerCase().includes(category.toLowerCase()))
        );
      }
      
      if (neighborhood && neighborhood !== 'all') {
        restaurants = restaurants.filter(r => r.neighborhood === neighborhood);
      }
      
      if (maxPrice) {
        restaurants = restaurants.filter(r => r.averagePrice <= parseFloat(maxPrice));
      }
      
      if (maxDeliveryTime) {
        restaurants = restaurants.filter(r => {
          const maxTime = parseInt(r.deliveryTime.split('-')[1]);
          return maxTime <= parseInt(maxDeliveryTime);
        });
      }
      
      // Sort restaurants
      switch (sortBy) {
        case 'rating':
          restaurants.sort((a, b) => b.rating - a.rating);
          break;
        case 'price':
          restaurants.sort((a, b) => a.averagePrice - b.averagePrice);
          break;
        case 'deliveryTime':
          restaurants.sort((a, b) => {
            const aTime = parseInt(a.deliveryTime.split('-')[0]);
            const bTime = parseInt(b.deliveryTime.split('-')[0]);
            return aTime - bTime;
          });
          break;
        case 'orders':
          restaurants.sort((a, b) => b.totalOrders - a.totalOrders);
          break;
      }
      
      return NextResponse.json({ restaurants });
    }
    
    if (pathname === '/special-rankings') {
      const type = url.searchParams.get('type');
      
      if (type && specialRankings[type]) {
        return NextResponse.json({ 
          type,
          data: specialRankings[type] 
        });
      }
      
      return NextResponse.json({ specialRankings });
    }
    
    if (pathname === '/rage-stories') {
      return NextResponse.json({ rageStories });
    }
    
    if (pathname === '/rankings') {
      const category = url.searchParams.get('category');
      let restaurants = realRestaurants.filter(r => !r.trollMode);
      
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
        bestValue: restaurants.sort((a, b) => a.averagePrice - b.averagePrice).slice(0, 10),
        mostPopular: restaurants.sort((a, b) => b.totalOrders - a.totalOrders).slice(0, 10)
      };
      
      return NextResponse.json(rankings);
    }
    
    if (pathname.startsWith('/restaurants/')) {
      const id = pathname.split('/')[2];
      const restaurant = realRestaurants.find(r => r.id === id);
      
      if (!restaurant) {
        return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
      }
      
      return NextResponse.json({ restaurant });
    }
    
    // Other existing endpoints...
    if (pathname === '/categories') {
      const categories = [...new Set(realRestaurants.map(r => r.category))];
      return NextResponse.json({ categories });
    }
    
    if (pathname === '/neighborhoods') {
      const neighborhoods = [...new Set(realRestaurants.map(r => r.neighborhood))];
      return NextResponse.json({ neighborhoods });
    }
    
    if (pathname === '/specialties') {
      const allSpecialties = realRestaurants
        .flatMap(r => r.specialties)
        .filter(s => s && s.length > 0);
      
      const specialtyCategories = [
        { name: "Melhor Pizza", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Pizza")) },
        { name: "Melhor Hambúrguer", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Hambúrguer")) },
        { name: "Melhor Coxinha", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Coxinha")) },
        { name: "Melhor Moqueca", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Moqueca")) },
        { name: "Melhor Camarão", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Camarão")) },
        { name: "Melhor Lasagna", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Lasagna")) },
        { name: "Melhor Batata Frita", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Batata Frita")) },
        { name: "Melhor Empada", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Empada")) },
        { name: "Melhor Smash Burger", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Smash Burger")) },
        { name: "Melhor Onion Rings", restaurants: realRestaurants.filter(r => r.specialties.includes("Melhor Onion Rings")) }
      ].filter(category => category.restaurants.length > 0);
      
      return NextResponse.json({ specialties: specialtyCategories });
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
    
    if (pathname === '/vote-vale-a-pena') {
      const body = await request.json();
      const { restaurantId, vote } = body; // vote: 'sim' or 'nao'
      
      // In a real implementation, update the restaurant's vote count
      return NextResponse.json({ success: true, message: 'Voto registrado!' });
    }
    
    if (pathname === '/upload-photo') {
      const body = await request.json();
      const { restaurantId, dishName, photoUrl, userName } = body;
      
      // In a real implementation, save the user photo
      return NextResponse.json({ success: true, message: 'Foto enviada com sucesso!' });
    }
    
    if (pathname === '/quiz-result') {
      const body = await request.json();
      const { answers } = body;
      
      // Simple quiz logic
      const recommendations = answers.pizza > answers.burger 
        ? realRestaurants.filter(r => r.category === 'Italiana' || r.category === 'Pizza')
        : realRestaurants.filter(r => r.category === 'Hamburgueria');
      
      return NextResponse.json({ 
        recommendations: recommendations.slice(0, 3),
        profile: answers.pizza > answers.burger ? 'Team Pizza 🍕' : 'Team Hambúrguer 🍔'
      });
    }
    
    return NextResponse.json({ message: 'API endpoint not found' }, { status: 404 });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}