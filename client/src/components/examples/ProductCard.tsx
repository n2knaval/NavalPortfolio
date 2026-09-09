import ProductCard from '../ProductCard'

export default function ProductCardExample() {
  return (
    <div className="p-8 bg-background">
      <ProductCard
        title="TED - AI Governance Platform"
        description="AI-powered governance automation and compliance suite integrating 50+ enterprise systems to streamline decision-making and ensure regulatory compliance."
        category="B2B"
        metrics={[
          "60% reduction in governance time",
          "80% faster insights",
          "AI-driven compliance automation"
        ]}
      />
    </div>
  )
}
