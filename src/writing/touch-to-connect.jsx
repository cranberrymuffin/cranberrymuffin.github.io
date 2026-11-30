import { useEffect } from 'react';
import Navigation from '../navigation/Navigation';
import { ReadCount } from '../analytics/goatcounter';
import './writing.css';

export default function TouchToConnectBlogPost() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="main" className="main">
      <Navigation />
      <div id="writing" className="writing">
        <h1>
          The asymmetry of social media: making digital connections match the
          real world
        </h1>
        <i>
          First published <time dateTime="2026-11-29">Nov 29, 2026</time>
          <ReadCount />.
        </i>
        <p>
          Friendships fade. Most of us have people we see for a while, and then
          we don't. On the flip side, we have people we see forever and always.
          And in the middle, we have people who come and go through our lives.
          Social media doesn't reflect this. Anyone we can reach over the world
          wide web can become a friend forever, whether we still know them or
          ever did.
        </p>
        <p>
          I wanted to build a social app where friends reflected who we actually
          meet and see in person. The app would work as a utility that reminds
          us to see each other again. We could follow through and keep the
          friendship, or let it drift and fade away, just like friendships do in
          the real world. The idea boils down to two concepts:
        </p>
        <ul>
          <li>
            Connections come from proximity. Two people meet in person, and the
            app turns that moment into a connection.
          </li>
          <li>
            Connections expire. A connection fades unless the two people meet
            again in person.
          </li>
        </ul>

        <h2>Rebecca: Multipeer Connectivity ASCII art</h2>
        <p>
          The oldest version of touching devices to make a digital friend is the
          Tamagotchi. If a Tamagotchi could do it in the 2000s, proximity-based
          connection should work on today's phones, with all their computing
          power.
        </p>

        <h3>The ASCII art game</h3>
        <p>
          I wanted to explore a proximity-based connection game at the Recurse
          Center, to prove that location could limit who a phone connects with.
          My batch-mate Rebecca introduced me to Multipeer Connectivity on iOS.
          The proof of concept connected two devices over Multipeer Connectivity
          and brought them together to show a piece of ASCII art. In this
          version, users had to select a peer to pair with.
        </p>

        <p>
          We built out the Multipeer connection flow in an app called Pixel
          Pals. You enter a display name, and the phone starts advertising
          itself and searching for other phones running the app at the same
          time. Every phone it finds shows up in a list with a Join button.
          Tapping Join sends an invitation, and the other person gets a popup to
          accept or decline. Once they accept, both phones join an encrypted
          session and move to a calibration screen, where the two phones have to
          line up to show a complete piece of art. If either person taps
          Disconnect or leaves the app, the session ends and both phones go back
          to the list.
        </p>
        <table className="photo-table">
          <tbody>
            <tr>
              <td>
                <figure>
                  <img
                    alt="Pixel Pals list of nearby phones, showing friend 2 with a Join button"
                    src="/pixel-pals-peer-list.png"
                  ></img>
                  <figcaption>Nearby phones show up in a list.</figcaption>
                </figure>
              </td>
              <td>
                <figure>
                  <img
                    alt="Incoming Invitation popup reading friend 1 wants to connect, with Decline and Accept buttons"
                    src="/pixel-pals-invitation.png"
                  ></img>
                  <figcaption>Tapping Join sends an invitation.</figcaption>
                </figure>
              </td>
            </tr>
            <tr>
              <td>
                <figure>
                  <img
                    alt="Calibration screen showing the left half of an ASCII art heart at the right edge"
                    src="/pixel-pals-calibration-left.png"
                  ></img>
                  <figcaption>
                    One phone shows the left half of the art.
                  </figcaption>
                </figure>
              </td>
              <td>
                <figure>
                  <img
                    alt="Calibration screen showing the right half of an ASCII art heart at the left edge"
                    src="/pixel-pals-calibration-right.png"
                  ></img>
                  <figcaption>
                    The other shows the right half. Line them up to complete the
                    heart.
                  </figcaption>
                </figure>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          The list was the catch. Multipeer Connectivity can tell you which
          phones are nearby, roughly within Wi-Fi or Bluetooth range, but not
          how close they are. So the app couldn't notice two phones coming
          together on its own. The user had to pick the other person by name.
        </p>

        <h3>SeeYa: blob pets over Bluetooth</h3>
        <p>
          After the ASCII art game, I wanted to see what could happen after two
          phones connect. I built a game called SeeYa where each person has a
          blob pet, like a Tamagotchi. This time I skipped Multipeer
          Connectivity and used plain Bluetooth. You tap Find Others, and your
          phone starts advertising itself and scanning for other phones running
          the app. Nearby phones show up in a list, sorted by signal strength
          and labeled from Very Close to Very Far. It was my first attempt at
          sensing distance, but you still had to pick someone from the list to
          connect.
        </p>
        <table className="photo-table">
          <tbody>
            <tr>
              <td>
                <figure>
                  <img
                    alt="SeeYa with a pink blob pet above a list of nearby phones labeled Very Close, Close, and Far, each with a Mix button"
                    src="/seeya-nearby-list.png"
                  ></img>
                  <figcaption>
                    Nearby phones, sorted from Very Close to Very Far.
                  </figcaption>
                </figure>
              </td>
              <td>
                <figure>
                  <img
                    alt="SeeYa after connecting, showing Connected! Colors mixed and the blob pet now periwinkle after mixing with a blue phone"
                    src="/seeya-colors-mixed.png"
                  ></img>
                  <figcaption>
                    After mixing with the blue phone at the top of the list, the
                    pink pet turns periwinkle.
                  </figcaption>
                </figure>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          When you connected, your pet changed color. The app made up a color
          for the other phone from its Bluetooth ID, averaged it with your pet's
          color, and saved the result, so your pet carried a little of everyone
          it had met. I saw this as a first sketch of trading something between
          two phones once they meet.
        </p>

        <h2>Anu (part 1): Confidence in the vision</h2>
        <p>
          Later in 2025, I was on the train with my friend Anu, joining her on
          an errand to the Upper East Side. I told her about my idea for an app
          where you touch phones to make a connection. All I had at the time
          were my color blobs.
        </p>
        <p>
          Talking to Anu about my vision made me believe that a social app based
          on proximity and time could succeed. A lot of my original vision was
          built around expiry and losing touch. Anu argued that expiry doesn't
          help people keep a friendship going. She convinced me to rethink
          expiry as:
        </p>
        <ul>
          <li>Reminders to see each other, and streaks for keeping up.</li>
          <li>
            A memory timeline of albums, cards, and shared moments from the time
            you spent together.
          </li>
        </ul>

        <h2>Anu (part 2): Ultra-Wideband (UWB)</h2>
        <p>
          Anu proved that physically touching phones could make a connection,
          using Ultra-Wideband (UWB). Every earlier proof of concept showed you
          everyone nearby and made you pick who to connect with. With Anu's
          proof of concept, touching phones was all it took to trigger a data
          transfer.
        </p>
        <p>
          UWB is a radio chip in newer iPhones and Android phones that measures
          the distance to another UWB device down to a few centimeters. Apple
          exposes it through a framework called Nearby Interaction. In this
          version, Bluetooth finds the other phone and UWB tells us when the two
          are touching. Nothing goes through a server.
        </p>

        <h3>Finding each other over Bluetooth</h3>
        <p>
          It starts with Bluetooth. Every phone on the connection screen
          advertises itself and scans for others at the same time. When two
          phones find each other, one connects to the other. Before they can
          measure distance, they have to swap discovery tokens, small keys that
          let two phones range to each other. The phones swap them over
          Bluetooth: the connecting phone reads the other phone's token, then
          writes its own back. Both phones then start ranging, so each one gets
          its own measurement of the distance.
        </p>

        <h3>Detecting a touch</h3>
        <p>
          Each nearby phone gets its own ranging session, so you can be near
          several people at once and each one is tracked separately. Several
          times a second, each session reports a distance, and the app sorts the
          other phone into one of three bands: touching (7 centimeters or less),
          nearby (within a meter), or out of range.
        </p>
        <p>
          A friend request fires when the phones come apart again. When a phone
          enters the touching band, the app remembers it. When it leaves, the
          app sends a message over Bluetooth with your name and profile. Waiting
          for the pull-away means one tap counts as one connection request. A
          5-second cooldown stops the same pair from connecting twice in a row.
        </p>

        <table className="photo-table">
          <tbody>
            <tr>
              <td>
                <figure>
                  <img
                    alt="Aparna's phone: Boop screen with a card reading Anu, Connected, touch to connect"
                    src="/boop-connected-aparna.png"
                  ></img>
                  <figcaption>My phone sees Anu.</figcaption>
                </figure>
              </td>
              <td>
                <figure>
                  <img
                    alt="Anu's phone: Boop screen with a card reading Aparna, Connected, touch to connect"
                    src="/boop-connected-anu.png"
                  ></img>
                  <figcaption>Anu's phone sees me.</figcaption>
                </figure>
              </td>
            </tr>
            <tr>
              <td>
                <figure>
                  <img
                    alt="Aparna's phone: Boop! Anu over a gradient that runs from pink and orange at the top to teal and blue at the bottom"
                    src="/boop-mixed-aparna.png"
                  ></img>
                  <figcaption>
                    After touching to connect, our profile colors blend
                    together.
                  </figcaption>
                </figure>
              </td>
              <td>
                <figure>
                  <img
                    alt="Anu's phone: Boop! Aparna over a gradient that runs from teal and blue at the top to pink and orange at the bottom"
                    src="/boop-mixed-anu.png"
                  ></img>
                  <figcaption>
                    Anu's phone shows the same mix, with her colors on top.
                  </figcaption>
                </figure>
              </td>
            </tr>
          </tbody>
        </table>

        <h3>Saving the connection</h3>
        <p>
          The phone that receives the connection request saves the sender as a
          contact and logs the meeting, then sends a confirmation back so both
          phones end up with the record. Connections between the same two people
          within six hours count as one meeting.
        </p>

        <h3>The tradeoffs of UWB</h3>
        <p>
          Ultra-Wideband is precise because it measures the distance directly.
          The downside is reach. Users have to grant an extra permission before
          the app can measure distance, and our version only works between
          iPhones with the UWB chip.
        </p>
        <p>
          UWB itself isn't an Apple-only technology. Many newer Android phones,
          like the Pixel Pro models and Samsung's Galaxy Ultra line, have a UWB
          chip, and Android lets apps range between them through its own UWB
          library. The problem is getting the two platforms to talk. We used
          Apple's Nearby Interaction framework, and its phone-to-phone ranging
          only pairs Apple devices with each other. For an Android phone to
          range with an iPhone, it has to pretend to be a UWB accessory and
          follow Apple's accessory protocol. That means writing our own
          Bluetooth handshake to swap the setup details on both sides, and
          matching Apple's ranging settings exactly on Android. It's possible,
          but neither framework does it for you, so each platform needs custom
          work.
        </p>

        <h2>Sam: RunInto.app</h2>
        <p>
          In fall 2026, I reconnected with a childhood friend and met his
          partner, Sam. Sam built{' '}
          <a href="https://runinto.app" target="_blank" rel="noreferrer">
            RunInto
          </a>
          , a proximity-based social app that comes at the idea from another
          angle: it shows you when friends are nearby. Friends appear on your
          map when they're within about a mile, and you can wave, text, or meet
          up.
        </p>
        <table className="photo-table">
          <tbody>
            <tr>
              <td>
                <figure>
                  <img
                    alt="RunInto map showing friends Maya, Ava, and Jonah within a one-mile circle, with a Visible to 3 friends nearby banner at the top"
                    src="/runinto-map.png"
                  ></img>
                  <figcaption>
                    Friends within about a mile show up on the map. Screenshot
                    from runinto.app.
                  </figcaption>
                </figure>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          When Sam told me about the app, I was obsessed. A social app that
          brings people together in real life was the spirit of my original
          idea. On his app, you added friends by phone number. I told him he
          should add tap to friend, so people could connect in person. He came
          back with a different way to do it: the phone's accelerometer, the
          motion sensor, instead of UWB. UWB needs an extra permission from the
          user and a UWB chip in the phone, and he wanted to avoid both.
        </p>

        <h2>Bradley: A cross platform solution</h2>
        <p>
          Switching to the accelerometer also makes touch to connect work on
          both iOS and Android, and on many more phones. The UWB version only
          ran on newer iPhones with the UWB chip, through Apple's Nearby
          Interaction framework.
        </p>
        <p>
          Every phone has an accelerometer, and iOS and Android both let apps
          read it. Because a server does the matching, the two phones never talk
          to each other directly, so an iPhone can bump an Android phone. Each
          platform only has to detect a jolt and report it the same way.
        </p>
        <p>
          My Recurse Center batch-mate Bradley has an Android phone and I have
          an iPhone. Bradley and I have worked together on a lot of projects, so
          I thought this would be a great one to build together across our two
          platforms.
        </p>

        <h3>Detecting a bump</h3>
        <p>
          A connection takes three pieces: the accelerometer detects a jolt, GPS
          records where it happened, and a server decides which phones bumped
          together based on their timestamps.
        </p>
        <p>
          The phone watches for a sharp movement. A single bump is a short
          gesture: the phones come together, hit, and pull apart. The app treats
          that whole gesture as one event, so the pull-away doesn't count as a
          second bump. The sensitivity comes from the server, so we can tune it
          without shipping a new build.
        </p>
        <p>
          The phone reports when the hardest moment of the impact happened,
          along with its location and how accurate it is. The server joins the
          phones whose bumps happened close together in time and place, and
          whose peaks line up within 600 milliseconds. When the bump closes,
          both phones reveal the result.
        </p>

        <h3>Getting two phones to agree on the time</h3>
        <p>
          Matching peaks only works if both phones agree on what time it is, and
          phones don't. In one test, Bradley's Android phone was consistently
          1.3 seconds fast while the iPhone next to it was within a few
          milliseconds. We assumed something was wrong with the phone, but
          Android only corrects its clock when it's more than about two seconds
          off, so a normal phone with automatic time turned on can sit a second
          or two off for as long as it likes. iPhones stay much closer. And
          since we can't check or change anyone's settings, the app has to
          assume some phones are seconds off.
        </p>
        <p>
          So each phone measures how far its clock is from the server's. It asks
          the server for the time five times. For each answer, it assumes the
          server read its clock halfway through the round trip, and it keeps the
          answer that came back fastest, since that one leaves the least room
          for network delay to skew it. The phone redoes this every minute and
          whenever the system clock changes, then converts the moment of impact
          to the server's clock before sending it. If a phone hasn't synced yet,
          the server falls back to the time it received the signal, minus how
          long ago the phone says the impact happened.
        </p>
        <p>
          After the correction, the Android phone and the iPhone reported the
          same bumps within 9 to 26 milliseconds of each other. Without it,
          every pair would have been 1.3 seconds apart, far outside the
          600-millisecond window.
        </p>

        <h3>Scaling the server</h3>
        <p>
          The server can also scale out without breaking this. Matching doesn't
          happen in any one server's memory. Each signal locks its patch of the
          map in the database before looking for a partner, so two jolts from
          the same place are handled one at a time, even if they reach different
          servers.
        </p>

        <h3>Keeping iOS and Android in step</h3>
        <p>
          It's the same design on iOS and Android. The Android app uses the same
          endpoints and handles the same errors. We keep the two in step with a
          shared copy file and parity checks, and with Bradley's Android phone
          always on the other end of the test bumps.
        </p>

        <h2>Comparing approaches</h2>
        <p>
          Each approach tries to answer the same question: did these two phones
          come into intentional contact?
        </p>
        <ul>
          <li>
            <strong>Multipeer Connectivity</strong> connects nearby iPhones
            directly over Wi-Fi and Bluetooth, with no server. It's easy to set
            up and good at sending data between phones. It knows another phone
            is nearby, but not how close it is, so users had to pick a peer from
            a list instead of touching. It only runs on Apple devices.
          </li>
          <li>
            <strong>Plain Bluetooth</strong> runs on both iOS and Android and
            can find nearby phones and send small messages without a server. The
            only clue it gives about distance is signal strength, which jumps
            around as phones move, turn, or sit in a pocket. It can tell near
            from far, but not touching from a meter away.
          </li>
          <li>
            <strong>UWB</strong> works alongside Bluetooth: Bluetooth finds the
            other phone and carries the messages, and UWB measures the distance
            between the phones. It's precise, private, and works without a
            server. Our version only runs on newer iPhones, with both apps open,
            and it asks for an extra permission.
          </li>
          <li>
            <strong>Accelerometer</strong> uses no Bluetooth at all. It detects
            the impact and matches it on a server. It works on both platforms,
            needs no pairing, and asks for no extra permission beyond location.
            However, the server only knows each phone's rough location. This
            increases the likelihood of random error if two people jolt phones
            at the same moment in the same general location.
          </li>
        </ul>
      </div>
    </div>
  );
}
