import ProductCard from './ProductCard';

const products = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUz1fdlET1cxDZDMqudi28uuQpJNIrXCmZNvXt9OGDhRRH6No89yJcpjDFjL5Xe4jz7IJuChGdOTrZPT0qPUlrhyXRG5TMqghDgv3mptPHa04DUdkBJOPLDSU-UvnJBU51jk92Qgi4AZQuOqGJO2Lxm3luHGulU8aZDDP8TI_BJ0SUGaHuV1cg3s0l-8EDbLCF5lVHevL8ZtBRf1a1vBMM9h9mYxUOVxXtN4jPoJNsEQtLgSWtn6Qbpw4WCcncOSwOhMqWFkuCaRQ",
    price: "$55",
    name: "BURGER HOODIE",
    badge: "LTD ED.",
    badgeBg: "bg-primary",
    badgeStyle: "rotate-12",
    buttonBg: "bg-primary hover:bg-primary-hover",
    starShape: "starburst",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDq4HlKz5WcrUDMv6GshTcBdeNm4BNwuBnUSUuGqOq01_hpjv3SXuaY9en3Q9XiV_xEUzd5K2epZzL4RzBQCRH6ntE2HGfxEV19nmumMU7cZ7gc4if_WXsxJ3t42T3M5uJNGBMbBc4ZUl3gZCuXAGzmVIHuLz67HiTGFCQAFt0SgW0Gs6Gle3TlVRGNmk5t-NWeRifbZAYIQUSC8T8djGkm_e6vYVYj0grEnyTY7xjGnHkKl_fgD5HSmzisBMIwFrz-sMegdhdrXiw",
    price: "$32",
    name: "SPICY SHIRT",
    badge: "BEST SELLER",
    badgeBg: "bg-surface-cream",
    badgeStyle: "-rotate-12",
    buttonBg: "bg-primary hover:bg-primary-hover",
    starShape: "star-badge",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWt7Fpt4E1RSW6TnJ4j8NQpcgwHz_jQ1DcQRzjSPvMVVYrkrgZ1M0YdqBhs5Ifc96wGQnIUNC7Oo_Q-gFTf6yybL6NlEUrusQ3oyatxK5NNGjnuLTCL81tOGahPBDrsyfWs_biW8uQuu-nCS6mqaVka7Z9Ra3_FumhHgjJyYk1_peRZ25d-c-0NRLttDE9K2vOhHtZ_Oj7vOd9bs-3V2mPnH2qJypwWRAHzkDBNf4Zgbf0PtQcKerGRlFucBjoOikBVnhl44Ks3OU",
    price: "$25",
    name: "POTATO CAP",
    badge: "ONE SIZE",
    badgeBg: "bg-heading",
    badgeStyle: "rotate-6",
    buttonBg: "bg-primary hover:bg-primary-hover",
    starShape: "starburst",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFilRkKnDR35XWC43FLLnLwLVeJ-n-15Vdv3KqtjSfPB-pLGlsTadFDiKeH-nVImhQnh9S3mImot8FaIgxfdSZSi0u9IM5crUwSA0XbvVyIVmYN4ndY3fP7J7P_k1depSHmFf2OeE3A8wS7E_-r8DY1VE1UVszOldcypycyk3iTcTJ5f5fpF-EcmyyVYPF0I8to7GeJrZrbQ22g7XXHpNmFQbJxai0REBnb347k02nTFhTmIDZDsdq-ZnApXVTLXhzkr3hSHQFMl0",
    price: "$89",
    name: "MENU KICKS",
    badge: "FRESH",
    badgeBg: "bg-secondary",
    badgeStyle: "rotate-45",
    buttonBg: "bg-heading",
    starShape: "starburst",
  },
];

export default function ProductGrid() {
  return (
    <section className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
      {/* Section Header */}
      <div className="mb-stack-lg flex items-center justify-between border-b-8 border-heading pb-4">
        <h2 className="font-display-lg text-display-lg text-heading uppercase italic">FRESH PICKUPS</h2>
        <div className="bg-primary px-6 py-2 border-4 border-heading retro-shadow-hard font-label-bold text-white uppercase -rotate-3">
          NEW ARRIVALS
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {products.map((product) => (
          <ProductCard key={product.name} {...product} />
        ))}
      </div>
    </section>
  );
}
