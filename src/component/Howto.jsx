import React from 'react'
import Card from './Card';

const Howto = () => {
  return (
    <div className="h-screen">
      <article>
        <div className="grid grid-cols-3 gap-4 divide-x w-[90%] rounded-3xl bg-amber-200 mx-auto ">
          <Card
          number="01"
          sub="causes"
          body="We support education, healthcare, and poverty reduction."
          link="See Proof"
          />
          <Card
          number="02"
          sub="Get involve"
          body="Volunteer or donate your skill to make a difference."
          link="View Financials"
          />
          <Card
          number="03"
          sub="Donate"
          body="Contributen today and help us change lives and build a batter future."
        link="Learn More"
          />

          
        </div>
      </article>
    </div>
  );
}

export default Howto