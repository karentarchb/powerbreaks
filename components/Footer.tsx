import CTAButton from './CTAButton';

export default function Footer() {
  const handlePurchase = () => {
    window.open('https://pay.hotmart.com/J101347062P?bid=1755185266193', '_blank');
  };

  return (
    <footer className="bg-gray-900/80 backdrop-blur-sm border-t border-gray-700/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">PowerBreaks</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Empowering professionals worldwide with evidence-based strategies for sustained energy and peak performance.
            </p>
          </div>
          
          <div className="border-t border-gray-700/50 pt-8">
            <CTAButton
              href="https://pay.hotmart.com/J101347062P?bid=1755185266193"
              label="Get Workday Energy Hacks"
              dataCta="footer"
              className="px-10 py-4 rounded-lg text-lg mb-6"
            />
            
            <div className="text-gray-500 text-sm space-y-2">
              <p>✓ Instant digital download</p>
              <p>✓ 30-day money-back guarantee</p>
              <p>✓ Compatible with all devices</p>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-700/50 text-gray-500 text-sm">
            <p>&copy; 2024 PowerBreaks. All rights reserved.</p>
            <p className="mt-2">Transform your workday energy with proven strategies.</p>
            <p className="mt-2">By: <a href="https://www.linkedin.com/in/karen-t-archbold/" target="_blank" rel="noopener noreferrer">Karen Paola Torres Archbold</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}