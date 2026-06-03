import Image from "next/image";

export default function GalleryPage() {
  return (
    <div className="card">
      <h1>Gallery</h1>

      <hr style={{ margin: "20px 0" }} />
      <div style={{ marginTop: "20px" }}></div>
      <div className="gallery">
        <Image
          src="/images/geoff.jpg"
          alt="Basketball"
          width={300}
          height={200}
        />

        <Image
          src="/images/geoff1.jpg"
          alt="Dancing"
          width={300}
          height={200}
        />

        <Image
          src="/images/geoff2.jpg"
          alt="Graduation"
          width={300}
          height={200}
        />
      </div>
    </div>
  );
}