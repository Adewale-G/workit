import Navbar from '../components/Navbar';
import './globals.css';
import '../styles/styles.css';
import '../styles/navbar.css';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="upper-section">
          <div className="content">
            <h1>Data tailored to</h1>
            <p>your needs.</p>
            <Link href="/learn-more">
              <button className="learn-more-btn">Learn More</button>
            </Link>
          </div>
        </div>
        <Image src="/phone.png" alt="Centered Image" width={550} height={550} className="phone-image" />
        <div className="lower-section">
          <ul className="list">
            <li>
              <span className="circle">1</span>
              <div className="list-content">
                <h2>Actionable Insights</h2>
                <p>Unlock clear, practical recommendations from your data to boost efficiency and drive results in real-time.</p>
              </div>
            </li>
            <li>
              <span className="circle">2</span>
              <div className="list-content">
                <h2>Data-Driven Decisions</h2>
                <p>Leverage precise analytics to make informed choices that align with your business goals and market trends.</p>
              </div>
            </li>
            <li>
              <span className="circle">3</span>
              <div className="list-content">
                <h2>Always Affordable</h2>
                <p>Access powerful tools and insights at a price that scales with your needs, ensuring value without compromise.</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <div className="footer-content">
            <div className="footer-circle">
              <Image src="/profile.png" alt="Footer Circle Image" width={200} height={200} />
            </div>
            <div className="footer-square">
              <h2>Discover More</h2>
              <p>Unlock the full potential of your data with our advanced tools and insights.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
