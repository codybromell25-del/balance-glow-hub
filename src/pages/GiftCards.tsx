import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { isBlackFriday, GIFT_VOUCHER_DISCOUNT } from "@/lib/blackFriday";

import giftArtwork from "@/assets/balance-christmas-gift-vouchers.jpeg.asset.json";

const GiftCards = () => {
  return (
    <div className="min-h-screen">
      <SEO 
        title="Gift Cards | balance studios - Reformer Pilates"
        description="Give the gift of balance. Digital gift cards for Reformer Pilates classes. Valid at all 6 studios, never expires. Perfect for birthdays and special occasions."
        canonical="/gift-cards"
      />
      <Navigation />
      <main className="">
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              {isBlackFriday() && (
                <div className="mb-8 rounded-2xl bg-foreground text-background px-6 py-5 text-center">
                  <p className="font-heading italic text-sm md:text-base mb-1 text-background/85">Black Friday · three days only</p>
                  <p className="font-heading italic text-2xl md:text-3xl">{GIFT_VOUCHER_DISCOUNT}% off all gift vouchers</p>
                  <p className="text-sm opacity-80 mt-2">Choose any amount and enter code <strong className="font-semibold tracking-wider text-background">BLACKFRIDAY15</strong> at checkout. Buy as many as you like for different people, on the website or the balance app.</p>
                </div>
              )}
              <div className="overflow-hidden rounded-2xl bg-forest text-background shadow-xl">
                <div className="grid lg:grid-cols-[1.35fr_1fr]">
                  <div className="flex items-center justify-center">
                    <img
                      src={giftArtwork.url}
                      alt="balance gift vouchers with a forest-green Christmas ribbon and festive foliage"
                      width={1086}
                      height={768}
                      className="block h-auto w-full"
                      fetchPriority="high"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col justify-center px-6 pb-8 pt-6 sm:px-10 sm:py-10 lg:px-10 lg:py-12">
                    <p className="mb-4 text-xs uppercase tracking-[0.22em] text-background/75">A little joy, beautifully wrapped</p>
                    <h1 className="mb-5 font-heading text-3xl leading-tight sm:text-4xl lg:text-[2.6rem]">
                      Give the gift<br />of <span className="italic">balance.</span>
                    </h1>
                    <p className="mb-7 max-w-md text-base leading-relaxed text-background/85">
                      Share the joy of movement with someone you love. Choose any amount and send your digital gift card instantly.
                    </p>
                    <Button asChild size="lg" className="h-auto min-h-12 w-full whitespace-normal rounded-full bg-background px-6 py-3 text-base text-foreground hover:bg-background/90">
                      <a href="https://momence.com/balance/gift-card-checkout/62930" target="_blank" rel="noopener noreferrer">
                        Create gift card
                        <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
                      </a>
                    </Button>
                    <p className="mt-5 text-center text-sm text-background/75">Any amount · All 6 studios · Never expires</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-10 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                  How It Works
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center bg-forest text-background">
                    <span className="text-xl font-heading">1</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2">Choose & Purchase</h3>
                  <p className="text-muted-foreground">Select your gift card value and complete your purchase online.</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center bg-forest text-background">
                    <span className="text-xl font-heading">2</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2">Receive Instantly</h3>
                  <p className="text-muted-foreground">Your digital gift card will be emailed directly to you or your recipient — whichever you prefer!</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center bg-forest text-background">
                    <span className="text-xl font-heading">3</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2">Redeem & Enjoy</h3>
                  <p className="text-muted-foreground">Use the gift card code to book classes at any of our 6 studios.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default GiftCards;

