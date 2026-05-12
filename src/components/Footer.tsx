import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-white border-t border-black/5 py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <Link to="/" className="text-4xl font-bold tracking-tighter uppercase font-dot block mb-8">OVAL</Link>
          <p className="text-brand-gray max-w-sm mb-12">
            The future is transparent. Join us in our journey to create a more honest tech landscape.
          </p>
          <div className="space-y-2">
            <p className="text-[10px] font-dot text-brand-gray tracking-[0.2em] uppercase">Subscribe to our newsletter</p>
            <div className="flex border-b border-black max-w-md">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full py-3 text-xs font-dot uppercase tracking-widest focus:outline-none"
              />
              <button className="font-dot text-[10px] tracking-widest p-3 hover:text-brand-gray">JOIN</button>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div>
            <h4 className="font-dot text-[10px] tracking-widest text-brand-gray mb-6 uppercase">Products</h4>
            <ul className="space-y-4 text-sm font-medium uppercase tracking-tight">
              <li><Link to="/store">Phone (3)</Link></li>
              <li><Link to="/store">Ear (a)</Link></li>
              <li><Link to="/store">Watch Pro</Link></li>
              <li><Link to="/store">Store</Link></li>
            </ul>
          </div>
        </div>

        <div className="space-y-12">
          <div>
            <h4 className="font-dot text-[10px] tracking-widest text-brand-gray mb-6 uppercase">Support</h4>
            <ul className="space-y-4 text-sm font-medium uppercase tracking-tight">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Warranty</a></li>
              <li><a href="#">Returns</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-dot text-brand-gray tracking-widest">
        <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="#">PRIVACY POLICY</a>
          <a href="#">TERMS OF SERVICE</a>
          <a href="#">COOKIES</a>
        </div>
        <p>© 2026 OVAL TECHNOLOGY LTD. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
}
