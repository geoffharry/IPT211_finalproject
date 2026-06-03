import Image from "next/image";

export default function HomePage() {
  return (
    <div className="hero">
      <Image
        src="/images/profile.jpg"
        alt="Geoff Harry Mercado"
        width={200}
        height={200}
        style={{
          borderRadius: "50%",
          border: "4px solid #38bdf8",
        }}
      />

      <h1>Geoff Harry B. Mercado</h1>
      <h2>Aspiring IT Professional</h2>
    </div>
  );
}