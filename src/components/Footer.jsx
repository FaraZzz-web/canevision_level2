import { Leaf, Globe, Mail, Link as LinkIcon } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          <Leaf className="logo-icon" /> CaneVision AI
        </div>
        <p>&copy; 2026 CaneVision AgriTech. All rights reserved.</p>
        <div className="socials">
          <a href="#"><Globe size={20} /></a>
          <a href="#"><Mail size={20} /></a>
          <a href="#"><LinkIcon size={20} /></a>
        </div>
      </div>
    </footer>
  );
}
