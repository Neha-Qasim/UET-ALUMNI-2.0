import { useState } from 'react';

// The photo gallery of one event + a simple full-screen viewer (lightbox).
function EventGallery({ event }) {
  const [openIndex, setOpenIndex] = useState(null); // null = viewer closed

  const images = event.galleryImages;
  const HeadingTag = event.galleryHeadingTag || 'h3'; // the original used h3 on most pages, h4 on one
  const itemClass = event.galleryItemClass || '';

  // The ZIP only contains some full-size pictures. If one is missing we show the thumbnail instead.
  const bigPicture = (image) => image.fullImage || image.thumbnail;

  const showPrevious = () => setOpenIndex((openIndex - 1 + images.length) % images.length);
  const showNext = () => setOpenIndex((openIndex + 1) % images.length);

  return (
    <div className="features_sec42 two">
      <div className="container">
        <div id="imagesDiv">
          {event.galleryHeading && <HeadingTag className="gallery-heading">{event.galleryHeading}</HeadingTag>}
          {event.gallerySubheading && (
            <p className="gallery-subheading gallery-subtitle">{event.gallerySubheading}</p>
          )}

          <ul className="eventdetailsulimages">
            {images.map((image, index) => (
              <li className={itemClass} key={image.thumbnail}>
                <a href={bigPicture(image)} onClick={(e) => { e.preventDefault(); setOpenIndex(index); }}>
                  <img className="img-responsive nopadding" src={image.thumbnail} alt={image.alt} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {openIndex !== null && (
        <div className="lightbox-overlay" onClick={() => setOpenIndex(null)}>
          <button className="lightbox-button lightbox-close" onClick={() => setOpenIndex(null)}>&times;</button>
          <button className="lightbox-button lightbox-prev" onClick={(e) => { e.stopPropagation(); showPrevious(); }}>&#8249;</button>
          <img src={bigPicture(images[openIndex])} alt={images[openIndex].alt} onClick={(e) => e.stopPropagation()} />
          <button className="lightbox-button lightbox-next" onClick={(e) => { e.stopPropagation(); showNext(); }}>&#8250;</button>
          <div className="lightbox-counter">{openIndex + 1} / {images.length}</div>
        </div>
      )}
    </div>
  );
}

export default EventGallery;
