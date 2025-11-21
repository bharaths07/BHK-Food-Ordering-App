import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import RegistrationForm from './components/RegistrationForm';
import BenefitsSection from './components/BenefitsSection';
import FoodShowcase from './components/FoodShowcase';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';

const Register = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/menu-dashboard');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <div className="container mx-auto px-4 py-8 lg:py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              <div className="order-2 lg:order-1 space-y-8">
                <div className="hidden lg:block">
                  <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                    <Image
                      src="https://images.unsplash.com/photo-1719995118613-32b6dfbfbf19"
                      alt="Delicious spread of premium non-vegetarian dishes including biryani, kebabs, and curries arranged on rustic wooden table with traditional Indian serving bowls and garnishes"
                      className="w-full h-full object-cover" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
                      <div className="absolute bottom-6 left-6 right-6">
                        <h1 className="text-3xl font-bold text-white mb-2">
                          Authentic Desi Taste Meets Global Innovation
                        </h1>
                        <p className="text-white/90 text-sm">
                          Fresh, affordable, and high-quality non-veg dishes delivered to your doorstep
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <BenefitsSection />

                <div className="hidden lg:block">
                  <FoodShowcase />
                </div>

                <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                      <Icon name="Shield" size={24} color="var(--color-success)" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-foreground mb-2">
                        Safe & Secure Registration
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed caption">
                        Your personal information is encrypted and protected. We never share your data with third parties without your consent.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="bg-card rounded-2xl shadow-lg border border-border p-6 lg:p-8 lg:sticky lg:top-24">
                  <div className="mb-6">
                    <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                      Create Your Account
                    </h2>
                    <p className="text-muted-foreground">
                      Join thousands of food lovers enjoying premium non-veg cuisine
                    </p>
                  </div>

                  <RegistrationForm />

                  <div className="mt-6 pt-6 border-t border-border text-center">
                    <p className="text-sm text-muted-foreground">
                      Already have an account?{' '}
                      <Link
                        to="/login"
                        className="text-primary font-semibold hover:text-primary/80 transition-colors">

                        Sign in here
                      </Link>
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground caption">
                    <a href="#" className="hover:text-foreground transition-colors">
                      Terms of Service
                    </a>
                    <span>•</span>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Privacy Policy
                    </a>
                    <span>•</span>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Help Center
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:hidden mt-8">
              <FoodShowcase />
            </div>
          </div>
        </div>

        <div className="bg-muted/30 border-t border-border py-8 mt-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary mb-1 data-text">50K+</div>
                  <div className="text-xs text-muted-foreground caption">Happy Customers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1 data-text">500+</div>
                  <div className="text-xs text-muted-foreground caption">Menu Items</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1 data-text">4.8★</div>
                  <div className="text-xs text-muted-foreground caption">Average Rating</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1 data-text">30 Min</div>
                  <div className="text-xs text-muted-foreground caption">Avg Delivery</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-card border-t border-border py-6">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-muted-foreground caption">
            <p>© {new Date()?.getFullYear()} BHK Food. All rights reserved.</p>
            <p className="mt-2">Authentic Desi Taste • Fresh Ingredients • Premium Quality</p>
          </div>
        </div>
      </footer>
    </div>);

};

export default Register;