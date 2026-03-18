function Gallery() {

const images = [
  "https://media.istockphoto.com/id/2227521767/photo/professional-skin-screening-by-dermatologist-using-modern-device.webp?a=1&b=1&s=612x612&w=0&k=20&c=_WJfcfucU4igEmthUuY4bDL80p0ybGEcFWq-mvw0STo=", 
  "https://media.istockphoto.com/id/2215341975/photo/vertical-cupping-line-along-spine-with-visible-red-marks.webp?a=1&b=1&s=612x612&w=0&k=20&c=lpjpYQfVup243Vv_EOcO-5keFVhAE8YBCTVjK6BHR1g=", 
  "https://media.istockphoto.com/id/2261342908/photo/dermatologist-applying-laser-treatment-for-alopecia-in-a-male-patient.webp?a=1&b=1&s=612x612&w=0&k=20&c=LR9YZZiOGNzL4tz9aG4zL3-T_8TKvXkZLmYLiPBmcYQ=", 
  "https://plus.unsplash.com/premium_photo-1661769423164-62f8084820f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTk5fHxza2luJTIwY2xpbmljJTIwd2l0aCUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D", 
  "https://plus.unsplash.com/premium_photo-1706044172907-ab407440f94f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGltcGxlc3xlbnwwfHwwfHx8MA%3D%3D", 
  "https://plus.unsplash.com/premium_photo-1702598988071-3dc1f0ee3e5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGRlcm1hdG9sb2dpc3R8ZW58MHx8MHx8fDA%3D"  
]
  return (
    <section id="gallery" className="gallery fade-up">

      <span className="section-badge">Our Clinic</span>
      <h2>Inside Our Skin & Aesthetic Center</h2>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img src={img} alt="clinic gallery" />
            <div className="overlay">
              <p>Advanced Care</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Gallery