import Link from 'next/link';
import Layout from '../components/Layout';
import site from '../lib/site';

export default function Home() {
  return (
    <Layout title="BrewTrail | Fresh coffee to your door" description="BrewTrail is a coffee subscription that brings a new roast to your door.">
      <section className="hero">
        <h1>A new coffee trail, every month.</h1>
        <p>Freshly roasted beans picked to match your taste, delivered on the schedule you choose.</p>
        <Link className="button" href="/#contact">Join the waitlist</Link>
      </section>
      <section id="how">
        <h2>How it works</h2>
        <ol className="steps">
          <li><h3>Tell us your taste</h3><p>Fruity, chocolatey or bold. Pick what you enjoy.</p></li>
          <li><h3>We roast and ship</h3><p>Your beans are roasted shortly before they leave us.</p></li>
          <li><h3>Brew and rate</h3><p>Your ratings shape the next box.</p></li>
        </ol>
      </section>
      <section id="contact">
        <h2>Say hello</h2>
        <p>Email <a href={`mailto:${site.email}`}>{site.email}</a> to join the waitlist or ask about wholesale.</p>
      </section>
    </Layout>
  );
}
