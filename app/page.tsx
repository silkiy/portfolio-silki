import Home from "@/components/Home/Home";
import { StructuredData } from "@/components/Editorial/Editorial";

const HomePage = () => {
  return (
    <>
      <StructuredData
        data={{
          "@type": "ProfilePage",
          "@id": "https://wildansilki.xyz/#profilepage",
          url: "https://wildansilki.xyz",
          name: "Wildan Silki | Software Engineer",
          isPartOf: { "@id": "https://wildansilki.xyz/#website" },
          mainEntity: { "@id": "https://wildansilki.xyz/#person" },
          primaryImageOfPage: {
            "@id": "https://wildansilki.xyz/#profileimage",
          },
        }}
      />
      <Home />
    </>
  );
};

export default HomePage;
