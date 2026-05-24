/*
  ArtPixels - Product Data
  ============================================
  IMPORTANT: Replace placeholder image URLs with actual product images from https://artpixels.co/
  Image URL pattern: https://artpixels.co/cdn/shop/files/[filename]
  Update prices as per current offerings.
*/

const products = [
  // ---- Sketch Art ----
  {
    id: 1,
    name: "Charcoal Pencil Sketch",
    category: "Sketch Art",
    description: "Hand-drawn charcoal pencil sketch from your photo. Classic black & white portrait art with fine details and rich contrast.",
    price: 499,
    oldPrice: 999,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/charcoal-pencil-sketch.jpg",
    rating: 4.8
  },
  {
    id: 2,
    name: "Premium Charcoal Portrait",
    category: "Sketch Art",
    description: "Premium quality charcoal portrait with enhanced shading, deep tones, and museum-grade finishing on premium paper.",
    price: 999,
    oldPrice: 1999,
    badge: "Premium",
    image: "https://artpixels.co/cdn/shop/files/premium-charcoal-portrait.jpg",
    rating: 4.9
  },

  // ---- Fantasy Art ----
  {
    id: 3,
    name: "Fantasy Art",
    category: "Digital Art",
    description: "Transform your photo into a magical fantasy artwork with mystical elements, glowing effects, and creative digital painting.",
    price: 799,
    oldPrice: 1499,
    badge: "Creative",
    image: "https://artpixels.co/cdn/shop/files/fantasy-art.jpg",
    rating: 4.7
  },
  {
    id: 4,
    name: "Fantasy Couple Art",
    category: "Digital Art",
    description: "Romantic fantasy-themed couple portrait with enchanted backgrounds, celestial effects, and dreamy artistic touches.",
    price: 1199,
    oldPrice: 2199,
    badge: "Gift",
    image: "https://artpixels.co/cdn/shop/files/fantasy-couple-art.jpg",
    rating: 4.9
  },

  // ---- Restoration ----
  {
    id: 5,
    name: "Photo Restoration Art",
    category: "Restoration",
    description: "Restore old, damaged, or faded photographs to their original glory. Scratch removal, color correction, and detail enhancement.",
    price: 599,
    oldPrice: 1299,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/photo-restoration.jpg",
    rating: 4.8
  },
  {
    id: 6,
    name: "Advanced Photo Restoration",
    category: "Restoration",
    description: "Professional-grade restoration for severely damaged photos. Face reconstruction, colorization, and high-resolution output.",
    price: 1499,
    oldPrice: 2999,
    badge: "Premium",
    image: "https://artpixels.co/cdn/shop/files/advanced-restoration.jpg",
    rating: 4.9
  },

  // ---- Caricature ----
  {
    id: 7,
    name: "Caricature Art",
    category: "Caricature",
    description: "Funny and creative caricature drawing from your photo. Exaggerated features with humorous artistic style.",
    price: 699,
    oldPrice: 1399,
    badge: "Creative",
    image: "https://artpixels.co/cdn/shop/files/caricature-art.jpg",
    rating: 4.7
  },
  {
    id: 8,
    name: "Couple Caricature",
    category: "Caricature",
    description: "Custom couple caricature artwork perfect for engagements, weddings, anniversaries, or just for fun.",
    price: 999,
    oldPrice: 1899,
    badge: "Gift",
    image: "https://artpixels.co/cdn/shop/files/couple-caricature.jpg",
    rating: 4.8
  },

  // ---- Photo Merge ----
  {
    id: 9,
    name: "Merge Combination Art",
    category: "Photo Merge",
    description: "Combine multiple photos into a single artistic composition. Perfect for family portraits, group photos, and creative montages.",
    price: 799,
    oldPrice: 1599,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/merge-combination.jpg",
    rating: 4.6
  },
  {
    id: 10,
    name: "Family Merge Artwork",
    category: "Photo Merge",
    description: "Beautiful family merge artwork combining individual photos into one cohesive artistic family portrait.",
    price: 1299,
    oldPrice: 2499,
    badge: "Gift",
    image: "https://artpixels.co/cdn/shop/files/family-merge.jpg",
    rating: 4.8
  },

  // ---- Oil Painting ----
  {
    id: 11,
    name: "DG Oil Painting",
    category: "Oil Painting",
    description: "Digital oil painting effect that transforms your photo into a classic oil masterpiece with rich textures and vibrant colors.",
    price: 699,
    oldPrice: 1499,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/dg-oil-painting.jpg",
    rating: 4.7
  },
  {
    id: 12,
    name: "Premium DG Oil Painting",
    category: "Oil Painting",
    description: "Premium digital oil painting with enhanced brush strokes, deeper textures, and fine art gallery quality finish.",
    price: 1299,
    oldPrice: 2499,
    badge: "Premium",
    image: "https://artpixels.co/cdn/shop/files/premium-dg-oil.jpg",
    rating: 4.9
  },

  // ---- Canvas & Digital Art ----
  {
    id: 13,
    name: "DG Water Poster Art",
    category: "Digital Art",
    description: "Watercolor effect digital poster art with soft gradients, fluid transitions, and beautiful artistic wash effects.",
    price: 599,
    oldPrice: 1199,
    badge: "Creative",
    image: "https://artpixels.co/cdn/shop/files/water-poster-art.jpg",
    rating: 4.6
  },
  {
    id: 14,
    name: "DG Canvas Texture Art",
    category: "Digital Art",
    description: "Digital art with realistic canvas texture overlay giving your photo the look and feel of a painted canvas masterpiece.",
    price: 799,
    oldPrice: 1599,
    badge: "Creative",
    image: "https://artpixels.co/cdn/shop/files/canvas-texture-art.jpg",
    rating: 4.7
  },

  // ---- Handmade Paintings ----
  {
    id: 15,
    name: "Handmade Oil Canvas Painting",
    category: "Oil Painting",
    description: "Original handmade oil painting on stretched canvas by professional artists. Each stroke handcrafted from your photo reference.",
    price: 2999,
    oldPrice: 5999,
    badge: "Premium",
    image: "https://artpixels.co/cdn/shop/files/handmade-oil-canvas.jpg",
    rating: 5.0
  },
  {
    id: 16,
    name: "Acrylic Canvas Painting",
    category: "Canvas Art",
    description: "Vibrant acrylic painting on canvas with bold colors and modern artistic expression. Hand-painted by skilled artists.",
    price: 2499,
    oldPrice: 4999,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/acrylic-canvas.jpg",
    rating: 4.9
  },

  // ---- Glow Art ----
  {
    id: 17,
    name: "Glow Art",
    category: "Glow Art",
    description: "Illuminated glow art effect with neon-style glowing outlines and vibrant light effects on dark backgrounds.",
    price: 699,
    oldPrice: 1499,
    badge: "Creative",
    image: "https://artpixels.co/cdn/shop/files/glow-art.jpg",
    rating: 4.7
  },
  {
    id: 18,
    name: "Glow Portrait Painting",
    category: "Glow Art",
    description: "Stunning glow-in-the-dark portrait with LED-reactive paint effects. A unique and mesmerizing art piece.",
    price: 1499,
    oldPrice: 2999,
    badge: "Premium",
    image: "https://artpixels.co/cdn/shop/files/glow-portrait.jpg",
    rating: 4.8
  },

  // ---- Color Art ----
  {
    id: 19,
    name: "Color Pencil Pastel Art",
    category: "Color Art",
    description: "Soft color pencil pastel artwork with gentle blending and vibrant yet subtle color tones.",
    price: 699,
    oldPrice: 1499,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/color-pencil-pastel.jpg",
    rating: 4.7
  },
  {
    id: 20,
    name: "Pastel Portrait Art",
    category: "Color Art",
    description: "Beautiful pastel portrait with smooth color transitions and a soft, dreamy artistic finish.",
    price: 999,
    oldPrice: 1999,
    badge: "Gift",
    image: "https://artpixels.co/cdn/shop/files/pastel-portrait.jpg",
    rating: 4.8
  },
  {
    id: 21,
    name: "Crayons Paint Art",
    category: "Color Art",
    description: "Unique crayon painting art with vibrant textures and a nostalgic, playful artistic style.",
    price: 599,
    oldPrice: 1199,
    badge: "Creative",
    image: "https://artpixels.co/cdn/shop/files/crayons-paint.jpg",
    rating: 4.6
  },

  // ---- Printing ----
  {
    id: 22,
    name: "Canvas Printing",
    category: "Printing",
    description: "High-quality canvas print of your artwork or photo on stretched canvas with gallery wrap finish.",
    price: 899,
    oldPrice: 1799,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/canvas-printing.jpg",
    rating: 4.7
  },
  {
    id: 23,
    name: "Photo Framing",
    category: "Printing",
    description: "Professional photo framing with premium quality frames, matting, and UV-protective glass options.",
    price: 699,
    oldPrice: 1499,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/photo-framing.jpg",
    rating: 4.6
  },
  {
    id: 24,
    name: "Acrylic Photo Work",
    category: "Printing",
    description: "Premium acrylic print with stunning clarity, vivid colors, and a modern floating gallery look.",
    price: 1499,
    oldPrice: 2999,
    badge: "Premium",
    image: "https://artpixels.co/cdn/shop/files/acrylic-photo-work.jpg",
    rating: 4.8
  },

  // ---- Design ----
  {
    id: 25,
    name: "Logo Design",
    category: "Design",
    description: "Professional custom logo design for your brand. Multiple concepts with unlimited revisions until you're satisfied.",
    price: 1999,
    oldPrice: 3999,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/logo-design.jpg",
    rating: 4.9
  },
  {
    id: 26,
    name: "Website Designing",
    category: "Design",
    description: "Custom website design with modern UI/UX, responsive layout, and SEO-friendly structure for your business.",
    price: 4999,
    oldPrice: 9999,
    badge: "Premium",
    image: "https://artpixels.co/cdn/shop/files/website-design.jpg",
    rating: 4.8
  },
  {
    id: 27,
    name: "Photo Album Book Design",
    category: "Design",
    description: "Beautiful custom photo album book design with professional layout, themes, and premium print-ready formats.",
    price: 1499,
    oldPrice: 2999,
    badge: "Gift",
    image: "https://artpixels.co/cdn/shop/files/photo-album-book.jpg",
    rating: 4.7
  },

  // ---- Photo Editing ----
  {
    id: 28,
    name: "Photo Editing Service",
    category: "Restoration",
    description: "Professional photo editing including background removal, color correction, retouching, and enhancement.",
    price: 299,
    oldPrice: 699,
    badge: "Popular",
    image: "https://artpixels.co/cdn/shop/files/photo-editing.jpg",
    rating: 4.6
  }
];

const categories = [
  "All",
  "Sketch Art",
  "Digital Art",
  "Restoration",
  "Caricature",
  "Photo Merge",
  "Oil Painting",
  "Canvas Art",
  "Glow Art",
  "Color Art",
  "Printing",
  "Design"
];

const galleryImages = [
  { src: "https://artpixels.co/cdn/shop/files/gallery-1.jpg", alt: "Charcoal Sketch Artwork" },
  { src: "https://artpixels.co/cdn/shop/files/gallery-2.jpg", alt: "Oil Painting Portrait" },
  { src: "https://artpixels.co/cdn/shop/files/gallery-3.jpg", alt: "Fantasy Couple Art" },
  { src: "https://artpixels.co/cdn/shop/files/gallery-4.jpg", alt: "Canvas Texture Art" },
  { src: "https://artpixels.co/cdn/shop/files/gallery-5.jpg", alt: "Glow Art Portrait" },
  { src: "https://artpixels.co/cdn/shop/files/gallery-6.jpg", alt: "Caricature Art" },
  { src: "https://artpixels.co/cdn/shop/files/gallery-7.jpg", alt: "Water Poster Art" },
  { src: "https://artpixels.co/cdn/shop/files/gallery-8.jpg", alt: "Photo Restoration" }
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    text: "Absolutely stunning work! The charcoal sketch of my parents brought tears to my eyes. The attention to detail is incredible. Highly recommend ArtPixels!",
    rating: 5
  },
  {
    name: "Rahul Verma",
    location: "Delhi",
    text: "Got a fantasy couple portrait done for our anniversary. It was the best gift ever! The artist captured our essence perfectly. Will order again.",
    rating: 5
  },
  {
    name: "Ananya Reddy",
    location: "Hyderabad",
    text: "The photo restoration service is magical. They restored my grandmother's 60-year-old photo like it was taken yesterday. Thank you, ArtPixels!",
    rating: 5
  },
  {
    name: "Vikram Singh",
    location: "Bangalore",
    text: "Professional logo design at an affordable price. Delivered multiple concepts and revisions. Very happy with the final result. Great team!",
    rating: 5
  },
  {
    name: "Sneha Patel",
    location: "Ahmedabad",
    text: "The handmade oil painting exceeded my expectations. It's now the centerpiece of our living room. True artists at work!",
    rating: 5
  },
  {
    name: "Arun Kumar",
    location: "Chennai",
    text: "Fast delivery and amazing quality. The canvas print of our wedding photo looks like a gallery piece. Free delivery across India is a bonus!",
    rating: 5
  }
];
