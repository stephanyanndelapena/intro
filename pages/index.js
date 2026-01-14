import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>1. When you think about a "perfect" website, are you more drawn to how it (UI/UX, animations, layouts) or how it (databases, user authentication, logic)? Explain why.</p>
          <ul>
            <li>I am drawn to both the front end and the back end.
              I appreciate UI/UX because I want to understand how layouts are built and how different elements come together to develop a website from a wireframe.
              However, I am also fascinated by the back end because I enjoy the logic of coding. 
              I want to discover how things work 'in the shadows' and understand how data and user interactions are processed behind the scenes.</li>
          </ul>
        <p>2. Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?</p>
          <ul>
            <li>I am interested in continuing my journey with React and Next.js. My goal is to master these technologies for my future projects. 
              Last semester, we built a coffee shop POS system in our free-elective course, and that experience inspired me to use React for more full-stack development. 
              I am also very interested in Next.js because of how effective it is for building full-stack applications.</li>
          </ul>
        <p>3. What is one specific feature you've seen on a modern website that you've always wondered how to build?</p>
          <ul>
            <li>I've always been curious about how to implement real-time synchronization.
              In our recent coffee shop POS project, I noticed that the website wouldn't show database updates unless the page was manually refreshed.
              I want to learn how to bridge that gap and understand the logic that allows data to move from the backend to the frontend instantly,
              enabling features like live status changes or immediate notifications.</li>
          </ul>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}