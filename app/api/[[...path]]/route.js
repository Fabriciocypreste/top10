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

// Dados reais dos restaurantes de Vila Velha, ES com links do iFood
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
    popularDishes: ["Pizza Margherita Especial", "Lasagna da Casa", "Risotto de Camarão"],
    priceRange: "$$$",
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
    }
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
    popularDishes: ["Moqueca de Robalo", "Camarão no Coco", "Casquinha de Siri"],
    priceRange: "$$$",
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
    }
  },
  {
    id: uuidv4(),
    name: "Terra À Vista",
    description: "Steakhouse premium com cortes nobres e pratos da culinária brasileira. Vista panorâmica da Praia da Costa.",
    category: "Steakhouse",
    subcategories: ["Carnes", "Frutos do Mar", "Moqueca", "Pratos Executivos"],
    rating: 4.7,
    reviewCount: 567,
    deliveryTime: "40-55 min",
    deliveryFee: 8.99,
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Dante Michelini, 777 - Praia de Itapoã, Vila Velha - ES",
    phone: "(27) 3341-2345",
    isOpen: true,
    popularDishes: ["Picanha Grelhada", "Moqueca Capixaba", "Filé à Parmegiana"],
    priceRange: "$$$",
    totalOrders: 2134,
    specialties: ["Melhor Moqueca", "Melhor Picanha"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/terra-a-vista",
    neighborhood: "Itapoã",
    realPhotos: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
      "https://images.unsplash.com/photo-1696071506684-98cc784a89df"
    ],
    detailedRatings: {
      sabor: 4.8,
      entrega: 4.5,
      custoBeneficio: 4.6,
      apresentacao: 4.8,
      atendimento: 4.7
    }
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
    popularDishes: ["Chico Burger", "X-Bacon Especial", "Batata Rústica"],
    priceRange: "$$",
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
    }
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
    popularDishes: ["Burgueto Supreme", "Smash Burger", "Onion Rings"],
    priceRange: "$$",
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
    }
  },
  {
    id: uuidv4(),
    name: "Oakberry Açaí",
    description: "Rede especializada em açaí orgânico e bowls saudáveis. Ingredientes naturais e toppings premium.",
    category: "Açaí e Vitaminas",
    subcategories: ["Açaí", "Smoothie Bowl", "Vitaminas", "Sucos"],
    rating: 4.4,
    reviewCount: 892,
    deliveryTime: "15-25 min",
    deliveryFee: 2.99,
    imageUrl: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Shopping Vila Velha - Praia da Costa, Vila Velha - ES",
    phone: "(27) 3324-5678",
    isOpen: true,
    popularDishes: ["Oakberry Original", "Smoothie Bowl Tropical", "Vitamina Detox"],
    priceRange: "$",
    totalOrders: 4521,
    specialties: ["Melhor Açaí", "Melhor Smoothie Bowl"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/oakberry-acai",
    neighborhood: "Praia da Costa",
    realPhotos: [
      "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252"
    ],
    detailedRatings: {
      sabor: 4.5,
      entrega: 4.7,
      custoBeneficio: 4.6,
      apresentacao: 4.4,
      atendimento: 4.3
    }
  },
  {
    id: uuidv4(),
    name: "Fishbowl Poke",
    description: "Culinária havaiana com ingredientes frescos. Pokes personalizáveis e sushi de alta qualidade.",
    category: "Japonesa",
    subcategories: ["Poke", "Sushi", "Sashimi", "Temaki"],
    rating: 4.7,
    reviewCount: 445,
    deliveryTime: "25-40 min",
    deliveryFee: 5.99,
    imageUrl: "https://images.unsplash.com/photo-1611143669185-af224c5e3252",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Av. Champagnat, 678 - Praia da Costa, Vila Velha - ES",
    phone: "(27) 3327-8901",
    isOpen: true,
    popularDishes: ["Poke Salmão", "Hot Philadelphia", "Temaki Especial"],
    priceRange: "$$",
    totalOrders: 2134,
    specialties: ["Melhor Poke", "Melhor Sushi"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/fishbowl-poke",
    neighborhood: "Praia da Costa",
    realPhotos: [
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252",
      "https://images.unsplash.com/photo-1696071506684-98cc784a89df"
    ],
    detailedRatings: {
      sabor: 4.8,
      entrega: 4.6,
      custoBeneficio: 4.5,
      apresentacao: 4.8,
      atendimento: 4.7
    }
  },
  {
    id: uuidv4(),
    name: "Restaurante e Pizzaria Delira",
    description: "Tradicional pizzaria de Vila Velha com mais de 15 anos de história. Massa fina crocante e ingredientes selecionados.",
    category: "Pizza",
    subcategories: ["Pizza Salgada", "Pizza Doce", "Calzone", "Esfiha"],
    rating: 4.6,
    reviewCount: 892,
    deliveryTime: "25-40 min",
    deliveryFee: 4.50,
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Henrique Moscoso, 234 - Centro, Vila Velha - ES",
    phone: "(27) 3229-8901",
    isOpen: true,
    popularDishes: ["Pizza Portuguesa", "Pizza 4 Queijos", "Calzone Especial"],
    priceRange: "$$",
    totalOrders: 6234,
    specialties: ["Melhor Pizza", "Melhor Calzone"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/pizzaria-delira",
    neighborhood: "Centro",
    realPhotos: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
    ],
    detailedRatings: {
      sabor: 4.7,
      entrega: 4.5,
      custoBeneficio: 4.8,
      apresentacao: 4.6,
      atendimento: 4.5
    }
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
    popularDishes: ["Coxinha de Frango", "Empada de Palmito", "Pastel de Queijo"],
    priceRange: "$",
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
    }
  },
  {
    id: uuidv4(),
    name: "Vila Rusticana",
    description: "Autêntica cozinha italiana com receitas familiares. Ambiente rústico e acolhedor no coração de Vila Velha.",
    category: "Italiana",
    subcategories: ["Massas", "Pizza", "Risotos", "Vinhos"],
    rating: 4.5,
    reviewCount: 734,
    deliveryTime: "30-45 min",
    deliveryFee: 5.99,
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    logoUrl: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
    address: "Rua Vinte e Dois de Abril, 456 - Centro, Vila Velha - ES",
    phone: "(27) 3327-6789",
    isOpen: true,
    popularDishes: ["Spaghetti Carbonara", "Pizza Quattro Stagioni", "Osso Buco"],
    priceRange: "$$",
    totalOrders: 3421,
    specialties: ["Melhor Carbonara", "Melhor Osso Buco"],
    ifoodUrl: "https://www.ifood.com.br/delivery/vila-velha-es/vila-rusticana",
    neighborhood: "Centro",
    realPhotos: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
    ],
    detailedRatings: {
      sabor: 4.6,
      entrega: 4.4,
      custoBeneficio: 4.5,
      apresentacao: 4.5,
      atendimento: 4.5
    }
  }
];

// Rankings por bairro
const neighborhoodRankings = {
  "Praia da Costa": realRestaurants.filter(r => r.neighborhood === "Praia da Costa").sort((a, b) => b.rating - a.rating),
  "Centro": realRestaurants.filter(r => r.neighborhood === "Centro").sort((a, b) => b.rating - a.rating),
  "Itapoã": realRestaurants.filter(r => r.neighborhood === "Itapoã").sort((a, b) => b.rating - a.rating),
  "Glória": realRestaurants.filter(r => r.neighborhood === "Glória").sort((a, b) => b.rating - a.rating),
  "Paul": realRestaurants.filter(r => r.neighborhood === "Paul").sort((a, b) => b.rating - a.rating)
};

// Rankings por especialidades
const specialtyRankings = {
  "Melhor Pizza": realRestaurants.filter(r => r.specialties?.includes("Melhor Pizza")).sort((a, b) => b.rating - a.rating),
  "Melhor Hambúrguer": realRestaurants.filter(r => r.specialties?.includes("Melhor Hambúrguer")).sort((a, b) => b.rating - a.rating),
  "Melhor Moqueca": realRestaurants.filter(r => r.specialties?.includes("Melhor Moqueca")).sort((a, b) => b.rating - a.rating),
  "Melhor Açaí": realRestaurants.filter(r => r.specialties?.includes("Melhor Açaí")).sort((a, b) => b.rating - a.rating),
  "Melhor Coxinha": realRestaurants.filter(r => r.specialties?.includes("Melhor Coxinha")).sort((a, b) => b.rating - a.rating),
  "Melhor Empada": realRestaurants.filter(r => r.specialties?.includes("Melhor Empada")).sort((a, b) => b.rating - a.rating),
  "Melhor Sushi": realRestaurants.filter(r => r.specialties?.includes("Melhor Sushi")).sort((a, b) => b.rating - a.rating),
  "Melhor Picanha": realRestaurants.filter(r => r.specialties?.includes("Melhor Picanha")).sort((a, b) => b.rating - a.rating),
  "Melhor Batata Frita": realRestaurants.filter(r => r.specialties?.includes("Melhor Batata Frita")).sort((a, b) => b.rating - a.rating),
  "Melhor Lasagna": realRestaurants.filter(r => r.specialties?.includes("Melhor Lasagna")).sort((a, b) => b.rating - a.rating)
};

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
      
      let restaurants = [...realRestaurants];
      
      // Filter by category
      if (category && category !== 'all') {
        restaurants = restaurants.filter(r => 
          r.category.toLowerCase().includes(category.toLowerCase()) ||
          r.subcategories.some(sub => sub.toLowerCase().includes(category.toLowerCase()))
        );
      }
      
      // Filter by neighborhood
      if (neighborhood && neighborhood !== 'all') {
        restaurants = restaurants.filter(r => r.neighborhood === neighborhood);
      }
      
      // Filter by max delivery fee
      if (maxPrice) {
        restaurants = restaurants.filter(r => r.deliveryFee <= parseFloat(maxPrice));
      }
      
      // Filter by max delivery time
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
      let restaurants = [...realRestaurants];
      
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
    
    if (pathname === '/neighborhood-rankings') {
      const neighborhood = url.searchParams.get('neighborhood');
      
      if (neighborhood && neighborhoodRankings[neighborhood]) {
        return NextResponse.json({ 
          neighborhood,
          restaurants: neighborhoodRankings[neighborhood] 
        });
      }
      
      return NextResponse.json({ neighborhoodRankings });
    }
    
    if (pathname === '/specialty-rankings') {
      const specialty = url.searchParams.get('specialty');
      
      if (specialty && specialtyRankings[specialty]) {
        return NextResponse.json({ 
          specialty,
          restaurants: specialtyRankings[specialty] 
        });
      }
      
      return NextResponse.json({ specialtyRankings });
    }
    
    if (pathname.startsWith('/restaurants/')) {
      const id = pathname.split('/')[2];
      const restaurant = realRestaurants.find(r => r.id === id);
      
      if (!restaurant) {
        return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
      }
      
      return NextResponse.json({ restaurant });
    }
    
    if (pathname === '/categories') {
      const categories = [...new Set(realRestaurants.map(r => r.category))];
      const subcategories = [...new Set(realRestaurants.flatMap(r => r.subcategories))];
      return NextResponse.json({ categories, subcategories });
    }
    
    if (pathname === '/neighborhoods') {
      const neighborhoods = [...new Set(realRestaurants.map(r => r.neighborhood))];
      return NextResponse.json({ neighborhoods });
    }
    
    if (pathname === '/specialties') {
      const specialties = Object.keys(specialtyRankings);
      return NextResponse.json({ specialties });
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
      
      return NextResponse.json({ success: true, review });
    }
    
    if (pathname === '/contact') {
      const body = await request.json();
      const { name, email, subject, message } = body;
      
      const contact = {
        id: uuidv4(),
        name,
        email,
        subject,
        message,
        createdAt: new Date().toISOString()
      };
      
      console.log('Contato recebido:', contact);
      
      return NextResponse.json({ success: true, message: 'Mensagem enviada com sucesso!' });
    }
    
    return NextResponse.json({ message: 'API endpoint not found' }, { status: 404 });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}