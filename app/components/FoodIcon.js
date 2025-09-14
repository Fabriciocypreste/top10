export default function FoodIcon({ type, size = "w-12 h-12", animated = false }) {
  const icons = {
    pizza: "🍕",
    burger: "🍔",
    moqueca: "🍤",
    acai: "🍇",
    coxinha: "🥟",
    empada: "🥧",
    sushi: "🍣",
    picanha: "🥩",
    batata: "🍟",
    lasagna: "🍝",
    italian: "🍝",
    seafood: "🦐",
    japanese: "🍱",
    steakhouse: "🥩",
    churrascaria: "🥩",
    hamburgueria: "🍔",
    fast_food: "🍟",
    lanchonete: "🥪",
    salgaderia: "🥟",
    sorveteria: "🍦",
    vitaminas: "🥤",
    restaurant: "🍽️",
    star: "⭐",
    trophy: "🏆",
    fire: "🔥",
    heart: "❤️",
    clock: "⏰",
    delivery: "🚚",
    money: "💰",
    thumbs_up: "👍",
    chef: "👨‍🍳",
    plate: "🍽️"
  };

  const emoji = icons[type.toLowerCase()] || icons.restaurant;
  
  return (
    <div className={`${size} flex items-center justify-center ${animated ? 'animate-bounce' : ''}`}>
      <span className="text-4xl" role="img" aria-label={type}>
        {emoji}
      </span>
    </div>
  );
}