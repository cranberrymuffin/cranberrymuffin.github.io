import { useEffect } from 'react';
import Navigation from '../navigation/Navigation';
import { ReadCount } from '../analytics/goatcounter';
import './writing.css';

export default function MeatProxyBlogPost() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="main" className="main">
      <Navigation />
      <div id="writing" className="writing">
        <h1>I am a meat proxy</h1>
        <i>
          First published <time dateTime="2026-12-14">Dec 14, 2026</time>
          <ReadCount />.
        </i>
        <p>
          At my work, the ai writes the code, the ai reviews the code, and the
          ai responds to the code reviews with followup code from the ai
          feedback. The ai fixes the bugs, the ai creates the tasks. The ai
          communicates what got released to the company.
        </p>
        <p>What do I do?</p>
        <p>
          I ask for feedback on the work the ai did, and funnel that feedback
          back into the ai. Today I thought, what if I could get my ai to ask
          for that feedback for me. It operated my slack, and communicated in a
          very ai way, and cut out the middle man, me.
        </p>
        <p>
          I have been a meat proxy for over a year. I thought I was more
          powerful. But today when the ai communicated with my coworkers for me,
          it took away the last manual thing I did. They don’t need me anymore.
        </p>
        <p>
          The only time I do not feel like a meat proxy is when I am able to
          make decisions on the direction of what a user experiences. Thinking
          about what a user would like. Thinking about how to make an experience
          better. Thinking about how to make a product more intuitive. Thinking
          about how to make a UI beautiful.
        </p>
        <p>
          I do not want to be a software engineer anymore. I am fine with
          prompting Claude to write my code. But I also do not want to be a meat
          proxy anymore.
        </p>
        <p>
          I want to spend my time thinking about how to build compelling
          software products that users will love and will find value from.
        </p>
      </div>
    </div>
  );
}
