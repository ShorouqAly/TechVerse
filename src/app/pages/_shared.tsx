import Link from 'next/link';

export function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div
      className="py-20 px-8 text-center border-b border-primary/10"
      style={{ background: 'linear-gradient(135deg,rgba(0,255,136,.1),rgba(0,212,255,.1))' }}
    >
      <h1 className="font-orbitron text-5xl mb-4 gradient-text">{title}</h1>
      <p className="text-muted text-xl">{subtitle}</p>
    </div>
  );
}

export function ContentBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="section">
      <div className="max-w-3xl mx-auto">
        <div className="card p-12 text-muted leading-loose space-y-2">
          {children}
        </div>
      </div>
    </div>
  );
}

export function InfoH2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-orbitron text-2xl text-primary mt-8 mb-4 pb-2 border-b border-primary/15 first:mt-0">
      {children}
    </h2>
  );
}


export function ShippingPage() {
  return (
    <>
      <PageHero title="Shipping Information" subtitle="Fast, reliable delivery worldwide." />
      <ContentBox>
        <InfoH2>Standard Shipping</InfoH2>
        <p>Free on all orders over $50. Delivery in 3–5 business days within the US. Orders placed before 2 pm EST ship the same day.</p>
        <InfoH2>Overnight Shipping</InfoH2>
        <p>Available for $19.99 on eligible orders placed before 2 pm EST Monday–Friday. Delivered next business day.</p>
        <InfoH2>International Shipping</InfoH2>
        <p>We ship to 50+ countries. Rates calculated at checkout. Estimated delivery 7–14 business days. Customs duties may apply.</p>
        <InfoH2>Order Tracking</InfoH2>
        <p>You&apos;ll receive a shipping confirmation email with your tracking number as soon as your order ships.</p>
      </ContentBox>
    </>
  );
}

export function ReturnsPage() {
  return (
    <>
      <PageHero title="Returns & Exchanges" subtitle="30-day hassle-free returns. No questions asked." />
      <ContentBox>
        <InfoH2>Return Policy</InfoH2>
        <p>We offer a 30-day return window on all items. Products must be in their original condition with all accessories and original packaging intact.</p>
        <InfoH2>How to Return</InfoH2>
        <p>
          1. Log in to your TechVerse account.<br />
          2. Go to Orders and select the item you wish to return.<br />
          3. Click &ldquo;Initiate Return&rdquo; and select your reason.<br />
          4. Print your prepaid return label and drop off the package.
        </p>
        <InfoH2>Refunds</InfoH2>
        <p>Refunds are processed within 3–5 business days of receiving your return. Funds are returned to your original payment method.</p>
        <InfoH2>Exchanges</InfoH2>
        <p>For exchanges, please initiate a return and place a new order. This ensures the fastest processing time.</p>
      </ContentBox>
    </>
  );
}

export function WarrantyPage() {
  return (
    <>
      <PageHero title="Warranty Information" subtitle="Every purchase is backed by our TechVerse guarantee." />
      <ContentBox>
        <InfoH2>TechVerse 2-Year Warranty</InfoH2>
        <p>All products sold through TechVerse come with a minimum 2-year warranty covering manufacturer defects.</p>
        <InfoH2>What&apos;s Covered</InfoH2>
        <p>Manufacturing defects, hardware failures under normal use, and component malfunctions are all covered. We&apos;ll repair or replace your device at no cost.</p>
        <InfoH2>What&apos;s Not Covered</InfoH2>
        <p>Physical damage (drops, liquid damage), unauthorized modifications, and normal wear and tear are not covered under warranty.</p>
        <InfoH2>How to Claim</InfoH2>
        <p>Contact our support team with your order number. We&apos;ll diagnose the problem and ship a replacement within 3 business days.</p>
      </ContentBox>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" subtitle="We take your privacy seriously." />
      <ContentBox>
        <p className="text-muted/60 text-sm">Last updated: January 1, 2025</p>
        <InfoH2>Information We Collect</InfoH2>
        <p>We collect information you provide directly (name, email, shipping address, payment details) and usage data to improve our services.</p>
        <InfoH2>How We Use Your Information</InfoH2>
        <p>Your information is used to process orders, provide customer support, and improve our website. We never sell your personal data to third parties.</p>
        <InfoH2>Data Security</InfoH2>
        <p>We use 256-bit SSL encryption and are PCI DSS compliant. Payment card data is never stored on our servers.</p>
        <InfoH2>Cookies</InfoH2>
        <p>We use cookies to remember your cart and preferences. You can disable cookies in your browser settings.</p>
        <InfoH2>Contact</InfoH2>
        <p>For privacy concerns, contact us at <Link href="mailto:privacy@techverse.com" className="text-primary hover:underline">privacy@techverse.com</Link>.</p>
      </ContentBox>
    </>
  );
}
