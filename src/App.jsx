import { Routes, Route, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ScrollToTop from './ScrollToTop';
import { PageViewTracker } from './analytics/goatcounter';
import Resume from './resume/resume';
import Home from './home/Home';
import Animation from './home/Animation';
import Writing, { POSTS } from './writing/writing';
import ValentineBlogPost from './writing/valentine';
import TicTacToeBlogPost from './writing/tic-tac-toe';
import SnowstormBlogPost from './writing/snowstorm';
import PathRecorderBlogPost from './writing/path-recorder';
import GeminiAkinator from './writing/gemini-akinator';
import AsciiArtBlogPost from './writing/ascii';
import PortfolioPage from './portfolio/PortfolioPage';
import ThreeJsPlayground from './portfolio/ThreeJsPlayground';
import JSONParserBlogPost from './writing/json-parser';
import DogLinkedInBlogPost from './writing/dog-linkedin';
import GetUpBlogPost from './writing/get-up';
import TouchToConnectBlogPost from './writing/touch-to-connect';
import MeatProxyBlogPost from './writing/meat-proxy';
import LinkedInProfile from './linkedin/linkedin';
import DogLinkedInProfile from './linkedin/dog-linkedin';

export default function App() {
  const { pathname } = useLocation();
  const post = POSTS.find(p => p.path.toLowerCase() === pathname.toLowerCase());
  const title = post ? post.title : 'cranberrymuffin';

  return (
    <div>
      {/* Link previews (iMessage) run the page's JS, so this title is used. */}
      <Helmet>
        <title>{title}</title>
        <meta property="og:title" content={title} />
      </Helmet>
      <ScrollToTop />
      <PageViewTracker />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animation" element={<Animation />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/three-js-playground" element={<ThreeJsPlayground />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/blog" element={<Writing />} />
        <Route path="/linkedin" element={<LinkedInProfile />} />
        <Route path="/linkedin/dog" element={<DogLinkedInProfile />} />
        <Route path="/blog/valentine" element={<ValentineBlogPost />} />
        <Route path="/blog/tic-tac-toe" element={<TicTacToeBlogPost />} />
        <Route path="/blog/Snowstorm" element={<SnowstormBlogPost />} />
        <Route path="/blog/gemini-akinator" element={<GeminiAkinator />} />
        <Route path="/blog/ascii-art" element={<AsciiArtBlogPost />} />
        <Route path="/blog/json-validator" element={<JSONParserBlogPost />} />
        <Route path="/blog/path-recorder" element={<PathRecorderBlogPost />} />
        <Route path="/blog/dog-linkedin" element={<DogLinkedInBlogPost />} />
        <Route path="/blog/get-up" element={<GetUpBlogPost />} />
        <Route
          path="/blog/touch-to-connect"
          element={<TouchToConnectBlogPost />}
        />
        <Route path="/blog/meat-proxy" element={<MeatProxyBlogPost />} />
      </Routes>
    </div>
  );
}
