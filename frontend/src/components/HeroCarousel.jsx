import { useState, useEffect } from 'react';

// The big picture slider on the Home page.
// Same HTML/CSS classes as the Bootstrap carousel, but the sliding is done with React state.
function HeroCarousel({ slides }) {
  const [current, setCurrent] = useState(0); // number of the slide being shown

  const showNext = () => setCurrent((current + 1) % slides.length);
  const showPrevious = () => setCurrent((current - 1 + slides.length) % slides.length);

  // Change slide automatically every 5 seconds (like the original carousel).
  useEffect(() => {
    const timer = setInterval(() => setCurrent((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(timer); // stop the timer when we leave / change slide
  }, [current, slides.length]);

  return (
    <div className="master-slider ms-skin-default myslider" id="MainSlider">
      <div id="myCarousel" className="carousel slide">
        <ol className="carousel-indicators">
          {slides.map((slide, index) => (
            <li key={index} className={index === current ? 'active' : ''} onClick={() => setCurrent(index)}></li>
          ))}
        </ol>

        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div key={index} className={index === current ? 'item active' : 'item'}>
              <img src={slide.image} alt={slide.alt} width="1600" height="550" />
              <div className="overlaytextdiv">
                {slide.link ? (
                  <a href={slide.link} title={slide.linkTitle}>
                    <h2>{slide.title}</h2>
                  </a>
                ) : (
                  <h2>{slide.title}</h2>
                )}
              </div>
            </div>
          ))}
        </div>

        <a className="carousel-control left" href="#myCarousel" onClick={(e) => { e.preventDefault(); showPrevious(); }}>
          <span className="glyphicon glyphicon-chevron-left"></span>
        </a>
        <a className="carousel-control right" href="#myCarousel" onClick={(e) => { e.preventDefault(); showNext(); }}>
          <span className="glyphicon glyphicon-chevron-right"></span>
        </a>
      </div>
    </div>
  );
}

export default HeroCarousel;
