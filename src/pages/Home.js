import DestinationCard from "../components/DestinationCard";
import Hero from "../components/Hero";

export default function Home() {

  const destinations = [
    {
      name: "Ooty",
      desc: "Queen of Hill Stations with rolling hills and tea gardens.",
      img: "https://upload.wikimedia.org/wikipedia/commons/4/41/NMR_train_at_Ketti_05-02-26_75.jpeg"
    },
    {
      name: "Kodaikanal",
      desc: "The Princess of Hill Stations featuring dense forests.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5oaW5ud7IWeLAIkZUzKbXwEEXmb7UdmVKTg&s"
    },
    {
      name: "Coimbatore",
      desc: "The Manchester of South India with vibrant culture.",
      img: "https://www.colive.com/blog/wp-content/uploads/2018/04/wdwd.jpg"
    },
    {
      name: "Chennai",
      desc: "A coastal metropolis rich in history and traditional arts.",
      img: "https://vj-prod-website-cms.s3.ap-southeast-1.amazonaws.com/1765681589chennai-1696645169332.jpg"
    },
    {
      name: "Madurai",
      desc: "An ancient city known for its magnificent temples.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlnqxoLi7zT0_C5oqeXqYav37X-ErujWyCUg&s"
    },
    {
      name: "Goa",
      desc: "Famous for beaches, nightlife, and Portuguese heritage.",
      img: "https://experiencemyindia.com/wp-content/uploads/2024/08/Goa-Blog-Only.jpg"
    },
    {
      name: "Manali",
      desc: "A scenic hill station surrounded by snow-capped mountains and adventure sports.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW-CozimMIagaj0RjhIncuVeSulyXP9w7ESw&s"
    },
    {
      name: "Agra",
      desc: "Home to the iconic Taj Mahal, one of the Seven Wonders of the World.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0V8H1Xe0zdeKzeooyhjsNYxU6fYgzJt83MQ&s"
    },
    {
      name: "Jaipur",
      desc: "The Pink City known for royal palaces, forts, and rich heritage.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVYPk6Xx1UwOv6-wEUSKaHvn3NZwHtNRS64g&s"
    },
    {
      name: "Pondicherry",
      desc: "French colonial architecture with peaceful beaches and cafes.",
      img: "https://i.ytimg.com/vi/Jq6fIvnu7mg/maxresdefault.jpg",
      category: "Beach"
    }
  ];

  return (
  <div>

    <Hero />

    <div className="cards-container">
      {destinations.map((d, index) => (
        <DestinationCard
          key={index}
          name={d.name}
          desc={d.desc}
          img={d.img}
        />
      ))}
    </div>

  </div>
);
}