import CustomerHomepageCardComponent from "@/components/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "@/components/ProductHomepageCardComponent";


export default function Home() {
  return (
    
      <div className="w-full h-full flex items-center justify-center gap-7">
        <CustomerHomepageCardComponent />
        <ProductHomepageCardComponent />
        
      </div>
    
  );
}
