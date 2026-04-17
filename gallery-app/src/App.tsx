type CardProps = {
  title: string;
  description: string;
  imageUrl: string;
};

function Card({ title, description, imageUrl }: CardProps) {
  const handleClick = () => {
    console.log(`Подробнее о: ${title}`);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        width: "250px",
        textAlign: "center",
      }}
    >
      <img
        src={imageUrl}
        alt={title}
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "4px",
        }}
      />
      <h3>{title}</h3>
      <p style={{ fontSize: "14px", color: "#666" }}>{description}</p>
      <button
        onClick={handleClick}
        style={{
          padding: "8px 16px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Подробнее
      </button>
    </div>
  );
}

function App() {
  const cards = [
    {
      id: 1,
      title: "Природа",
      description: "Красивый пейзаж с горами",
      imageUrl: "https://picsum.photos/id/104/300/200",
    },
    {
      id: 2,
      title: "Город",
      description: "Ночной мегаполис",
      imageUrl: "https://picsum.photos/id/106/300/200",
    },
    {
      id: 3,
      title: "Море",
      description: "Пляж и океан",
      imageUrl: "https://picsum.photos/id/107/300/200",
    },
    {
      id: 4,
      title: "Лес",
      description: "Зеленые деревья",
      imageUrl: "https://picsum.photos/id/108/300/200",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Галерея карточек</h1>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
          marginTop: "30px",
        }}
      >
        {cards.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            imageUrl={card.imageUrl}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
