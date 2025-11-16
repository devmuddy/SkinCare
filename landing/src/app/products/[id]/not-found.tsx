import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-primary-light/5 to-accent-light/10 flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-6xl font-bold text-primary-brand">404</h1>
          <h2 className="text-2xl font-bold text-text">Product Not Found</h2>
          <p className="text-muted-foreground max-w-md">
            Sorry, we couldn't find the product you're looking for. It may have been removed or the link might be incorrect.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/#products" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              View Products
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
