// src/components/Gallery.jsx
import React from 'react';

const galleryItems = [
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.36.jpeg',
    alt: 'A group of altar servers in red and white vestments',
    caption: 'Altar servers gathered for a parish celebration',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.37.jpeg',
    alt: 'Five altar servers seated together',
    caption: 'A moment with the altar servers',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.37%20%281%29.jpeg',
    alt: 'A large group of altar servers outside the church',
    caption: 'Altar servers together outside the church',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.37%20%282%29.jpeg',
    alt: 'A group of young people gathered outside a parish building',
    caption: 'Young parishioners gathered at the church',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.38.jpeg',
    alt: 'A group of altar servers standing together outdoors',
    caption: 'Altar servers through the years',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.38%20%281%29.jpeg',
    alt: 'Three altar servers holding church items',
    caption: 'Serving at the altar',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.39.jpeg',
    alt: 'Altar servers standing inside the church',
    caption: 'A parish memory from the church',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.40.jpeg',
    alt: 'Altar servers gathered near a church altar',
    caption: 'A group of altar servers at church',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.41.jpeg',
    alt: 'Parishioners meeting in a hall',
    caption: 'Parish community gathered in the hall',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.42.jpeg',
    alt: 'A parish meeting viewed from the back of the hall',
    caption: 'A community meeting in the parish hall',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.44.jpeg',
    alt: 'Two clergy members standing outside a parish building',
    caption: 'Clergy together at the parish',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.45.jpeg',
    alt: 'Clergy and religious sisters gathered outdoors',
    caption: 'Parish clergy and religious sisters',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.49.jpeg',
    alt: 'Clergy greeting a member of the parish community',
    caption: 'A warm welcome among parish friends',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.58.jpeg',
    alt: 'A group of clergy gathered outside',
    caption: 'Clergy gathered in the parish grounds',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.37.03.jpeg',
    alt: 'A collage of parish friends from different generations',
    caption: 'Parish memories across generations',
  },
  {
    src: '/Images/WhatsApp%20Image%202026-12-03%20at%2017.37.09.jpeg',
    alt: 'A group of young parishioners outside a church building',
    caption: 'Young parishioners gathered together',
  },
];

function GalleryItem({ item }) {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div className="gallery-item">
      <div className="gallery-img" style={imgError ? { background: '#e6ded2' } : {}}>
        {!imgError && (
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <div className="gallery-caption">
        <i className="fas fa-camera-retro"></i> {item.caption}
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section className="gallery-section">
      <h2><i className="fas fa-images"></i> Parish life &amp; memories</h2>
      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <GalleryItem key={item.src} item={item} />
        ))}
      </div>
      <p style={{ marginTop: '1.2rem', fontSize: '0.9rem', color: '#6b5e4f', textAlign: 'center' }}>
        <i className="fas fa-camera"></i> Share your old photos with #RenewTheFold – we&rsquo;ll feature them here.
      </p>
    </section>
  );
}