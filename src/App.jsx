import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Blog from './pages/Blog.jsx'
import Post from './pages/Post.jsx'

// ---- CONFIG ----
const HERO_STYLE = 'swagger' // 'education' | 'swagger'

// Stripe hosted payment links (create real links in Stripe → Payment Links)
const STRIPE = {
  MEMBERSHIP: 'https://buy.stripe.com/test_membership_link_here',
  CERTIFICATION: 'https://buy.stripe.com/test_certification_link_here',
}

// Shopify Buy Button placeholders (replace later if using Shopify)
const SHOPIFY = {
  ENABLED: false,
  MEMBERSHIP_PRODUCT_HANDLE: 'roast-logic-membership',
  CERT_PRODUCT_HANDLE: 'home-barista-certification',
}

// ---- UI primitives ----
function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium border shadow-sm hover:shadow-md transition ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
function Card({ children, className = '' }) {
  return <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>
}

// ---- HERO variants ----
function HeroEducation() {
  return (
    <>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
        Education that brews into <span className="underline decoration-neutral-300">real coffee</span>.
      </h1>
      <p className="mt-4 text-neutral-600 max-w-prose">
        Roast Logic is your approachable hub for roasting know-how, barista skills, prosumer reviews and tasting—
        all funneled into delicious outcomes with Ox Coffee.
      </p>
    </>
  )
}

function HeroSwagger() {
  return (
    <>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
        Tame the bean. <span className="underline decoration-amber-700">Show your swagger.</span>
      </h1>
      <p className="mt-4 text-neutral-600 max-w-prose">
        Coffee is your bull. The machine, the beans, the roast—unpredictable until you step up. At Roast Logic we teach
        you to master the craft, control the chaos, and pour with style. Every cup a performance. Every pour a story.
      </p>
    </>
  )
}

// ---- Home page ----
function Home() {
  const [accent] = useState('bg-amber-900 text-white') // Ox Coffee vibe

  const payMembership = () => {
    if (SHOPIFY.ENABLED) {
      alert('Replace with Shopify Buy Button / cart open for Membership')
    } else {
      window.location.href = STRIPE.MEMBERSHIP
    }
  }
  const payCertification = () => {
    if (SHOPIFY.ENABLED) {
      alert('Replace with Shopify Buy Button / cart open for Certification')
    } else {
      window.location.href = STRIPE.CERTIFICATION
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-neutral-900 text-white grid place-content-center text-xs font-bold">RL</div>
            <div className="leading-tight">
              <div className="font-semibold text-lg">Roast Logic</div>
              <div className="text-xs text-neutral-500 -mt-0.5">Learn • Roast • Taste • Review</div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-4">
            <Link className="text-sm text-neutral-700 hover:text-black" to="/blog">Blog</Link>
            <a className="text-sm text-neutral-700 hover:text-black" href="#membership">Membership</a>
            <a className="text-sm text-neutral-700 hover:text-black" href="#certification">Certification</a>
            <a className="text-sm text-neutral-700 hover:text-black" href="#shop">Shop (Ox Coffee)</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            {HERO_STYLE === 'education' ? <HeroEducation /> : <HeroSwagger />}
            <div className="mt-6 flex gap-3 flex-wrap">
              <a href="#membership"><Button className="bg-white border-neutral-300">Join the Club</Button></a>
              <a href="#certification"><Button className="bg-white border-neutral-300">Earn Your Certificate</Button></a>
              <a href="#shop"><Button className={`${accent} border-neutral-900`}>Shop Ox Coffee</Button></a>
            </div>
          </div>
          <Card className="aspect-video md:aspect-[16/10] grid place-content-center text-center bg-gradient-to-br from-neutral-100 to-neutral-50">
            <div className="text-sm text-neutral-500">Hero Visual Placeholder\nDrop in banner image or video</div>
          </Card>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Roast Logic Club — Where Coffee Meets Swagger</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <h3 className="font-semibold">Free</h3>
            <p className="text-sm text-neutral-600 mt-1">Newsletter + blog access. Entry into the world.</p>
            <Button className="mt-3 bg-white border-neutral-300" onClick={() => (window.location.href = '/blog')}>Read Blog</Button>
          </Card>
          <Card>
            <h3 className="font-semibold">Home Barista Member</h3>
            <p className="text-sm text-neutral-600 mt-1">Members-only guides, community, discounts on Ox Coffee.</p>
            <Button className="mt-3 bg-white border-neutral-300" onClick={payMembership}>Join — $9.95/mo</Button>
          </Card>
          <Card>
            <h3 className="font-semibold">Annual Member</h3>
            <p className="text-sm text-neutral-600 mt-1">Everything in monthly, billed yearly with savings.</p>
            <Button className="mt-3 bg-white border-neutral-300" onClick={payMembership}>Join — $99/yr</Button>
          </Card>
        </div>
      </section>

      {/* Certification */}
      <section id="certification" className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Home Barista Certification</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <h3 className="font-semibold">What you’ll master</h3>
            <ul className="text-sm text-neutral-700 mt-2 list-disc pl-5 space-y-1">
              <li>Dial-in & extraction fundamentals</li>
              <li>Milk texturing & latte art basics</li>
              <li>Machine care & workflow</li>
              <li>Storytelling: serve with swagger</li>
            </ul>
            <Button className="mt-3 bg-white border-neutral-300" onClick={payCertification}>Get Certified — $249</Button>
          </Card>
          <Card>
            <h3 className="font-semibold">How it works</h3>
            <p className="text-sm text-neutral-600 mt-2">
              Complete modules, pass short quizzes, upload a quick video of your workflow. Digital + printable certificate,
              plus member badge for your profile.
            </p>
          </Card>
        </div>
      </section>

      {/* Shop (placeholder) */}
      <section id="shop" className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Shop (Ox Coffee)</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <h3 className="font-semibold">Seasonal Single Origin</h3>
            <p className="text-sm text-neutral-600">Peach, jasmine, bergamot.</p>
            <a href="https://your-ox-coffee-product-link" target="_blank" rel="noreferrer">
              <Button className="mt-3 bg-amber-900 text-white border-neutral-900">Buy Beans</Button>
            </a>
          </Card>
          <Card>
            <h3 className="font-semibold">Subscription</h3>
            <p className="text-sm text-neutral-600">Fresh deliveries; choose style & frequency.</p>
            <a href="https://your-ox-coffee-subscription-link" target="_blank" rel="noreferrer">
              <Button className="mt-3 bg-amber-900 text-white border-neutral-900">Subscribe</Button>
            </a>
          </Card>
          <Card>
            <h3 className="font-semibold">Starter Kit</h3>
            <p className="text-sm text-neutral-600">Grinder + brewer + filters + guide.</p>
            <a href="https://your-ox-coffee-starter-kit-link" target="_blank" rel="noreferrer">
              <Button className="mt-3 bg-amber-900 text-white border-neutral-900">View Kit</Button>
            </a>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="mx-auto max-w-7xl px-4 py-8 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-semibold">Roast Logic</div>
            <p className="text-neutral-600 mt-2">Education • Reviews • Courses • Shop (Ox Coffee)</p>
          </div>
          <div>
            <div className="font-semibold mb-2">Content</div>
            <ul className="space-y-1 text-neutral-600">
              <li><Link to="/blog" className="hover:text-black">Blog</Link></li>
              <li><a href="#membership" className="hover:text-black">Membership</a></li>
              <li><a href="#certification" className="hover:text-black">Certification</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Connect</div>
            <ul className="space-y-1 text-neutral-600">
              <li><a className="hover:text-black" href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a className="hover:text-black" href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-8 text-xs text-neutral-500">© {new Date().getFullYear()} Roast Logic • Ox Coffee integration</div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<Post />} />
    </Routes>
  )
}
